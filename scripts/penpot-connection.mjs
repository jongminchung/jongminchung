import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

export const projectRoot = new URL("../", import.meta.url);

/** @param {string | URL} [path] */
export function readPenpotConfig(path = new URL("penpot.json", projectRoot)) {
  const config = JSON.parse(readFileSync(path, "utf8"));
  const endpoint = new URL(config.mcp.url);
  if (
    endpoint.protocol !== "https:" ||
    endpoint.origin !== new URL(config.designSystem.penpotBaseUrl).origin ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash
  )
    throw new Error(
      "Penpot MCP must use the configured HTTPS origin without embedded credentials.",
    );
  return config;
}

export function readKubernetesSecret(config, name) {
  const { context, namespace } = config.mcp.kubernetes;
  try {
    const secret = JSON.parse(
      execFileSync(
        "kubectl",
        [
          "--context",
          context,
          "-n",
          namespace,
          "get",
          "secret",
          name,
          "-o",
          "json",
        ],
        {
          encoding: "utf8",
          timeout: 15_000,
          stdio: ["ignore", "pipe", "pipe"],
        },
      ),
    );
    return Object.fromEntries(
      Object.entries(secret.data ?? {}).map(([key, value]) => [
        key,
        Buffer.from(value, "base64").toString("utf8"),
      ]),
    );
  } catch {
    throw new Error(
      `Cannot read Penpot credentials from Kubernetes Secret ${namespace}/${name}; check kubectl context and Secret access.`,
    );
  }
}

export function redactCredentials(message, token = "") {
  let safe = String(message);
  if (token)
    safe = safe
      .replaceAll(token, "[REDACTED]")
      .replaceAll(encodeURIComponent(token), "[REDACTED]");
  return safe.replace(/([?&]userToken=)[^\s&#"']*/gi, "$1[REDACTED]");
}

export async function connectPenpot(config) {
  const { tokenSecret, tokenKey } = config.mcp.kubernetes;
  const token = readKubernetesSecret(config, tokenSecret)[tokenKey]?.trim();
  if (!token)
    throw new Error(
      "Penpot MCP token is missing from the configured Kubernetes Secret.",
    );
  const endpoint = new URL(config.mcp.url);
  endpoint.searchParams.set("userToken", token);
  const client = new Client({ name: "jongminchung-penpot", version: "1.0.0" });
  const redact = (message) => redactCredentials(message, token);
  // Request failures are reported by their caller with credentials removed.
  // oxlint-disable-next-line unicorn/prefer-add-event-listener -- The MCP SDK exposes a callback property, not EventTarget.
  client.onerror = () => {};
  try {
    await client.connect(new StreamableHTTPClientTransport(endpoint), {
      timeout: 20_000,
    });
  } catch (error) {
    await client.close();
    // oxlint-disable-next-line eslint/preserve-caught-error -- Raw SDK error causes can include the authenticated URL.
    throw new Error(redact(error.message));
  }
  return { client, redact };
}

export async function inspectPenpot(client, config) {
  const expectedId = JSON.stringify(config.designSystem.penpotFileId);
  const response = await client.callTool(
    {
      name: "execute_code",
      arguments: {
        code: `
        if (penpot.currentFile?.id !== ${expectedId}) throw new Error("Configured Penpot file is not connected.");
        return {
            file: {id: penpot.currentFile.id, name: penpot.currentFile.name},
            pages: penpot.currentFile.pages.map(page => ({id: page.id, name: page.name})),
            colors: penpot.library.local.colors.length,
            components: penpot.library.local.components.length,
            componentAssets: penpot.library.local.components.map(component => ({
                id: component.id,
                path: component.path,
                name: component.name
            })),
            tokenSets: penpot.library.local.tokens.sets.map(set => ({name: set.name, tokens: set.tokens.map(token => ({name: token.name, type: token.type, value: token.value}))}))
        };
    `,
      },
    },
    undefined,
    { timeout: 20_000 },
  );
  const text = response.content.find((item) => item.type === "text")?.text;
  let result;
  try {
    result = JSON.parse(text).result;
  } catch {
    /* Report a safe, stable error instead of raw transport data. */
  }
  if (
    response.isError ||
    !result?.file ||
    result.file.id !== config.designSystem.penpotFileId
  )
    throw new Error(
      "Penpot file session is unavailable or does not match penpot.json.",
    );
  return result;
}
