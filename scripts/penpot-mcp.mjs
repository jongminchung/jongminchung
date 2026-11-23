import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ToolListChangedNotificationSchema,
} from "@modelcontextprotocol/sdk/types.js";
import {
  connectPenpot,
  inspectPenpot,
  readPenpotConfig,
  redactCredentials,
} from "./penpot-connection.mjs";
import {
  designDifferences,
  readDesignTokens,
  syncDesignTokens,
} from "./penpot-design.mjs";

async function main() {
  const config = readPenpotConfig();
  const designConfig = config.designSystem;
  if (!designConfig.penpotFileId || !designConfig.penpotComponentsPageId)
    throw new Error(
      "Set the jongminchung project, file, and component page IDs in penpot.json.",
    );
  const sync = process.argv.includes("--sync-tokens");
  const check = sync || process.argv.includes("--check");
  const { client, redact } = await connectPenpot(config);
  try {
    let design = await inspectPenpot(client, config);

    if (check) {
      const expected = readDesignTokens(designConfig);
      const synchronizedColors = sync
        ? await syncDesignTokens(client, designConfig, expected)
        : [];
      if (sync) design = await inspectPenpot(client, config);
      const differences = designDifferences(designConfig, design, expected);
      process.stdout.write(
        JSON.stringify(
          {
            connected: true,
            file: design.file,
            pages: design.pages,
            components: design.components,
            foundationColorsMatched:
              Object.values(expected).reduce(
                (count, tokens) => count + tokens.length,
                0,
              ) -
              differences.missingColors.length -
              differences.mismatchedColors.length,
            synchronizedColors,
            ...differences,
          },
          null,
          2,
        ) + "\n",
      );
      if (
        Object.values(differences).some((difference) =>
          Array.isArray(difference) ? difference.length : difference,
        )
      ) {
        process.exitCode = 1;
      }
    }
  } catch (error) {
    await client.close();
    // oxlint-disable-next-line eslint/preserve-caught-error -- Raw SDK error causes can include the authenticated URL.
    throw new Error(redact(error.message));
  }
  if (check) {
    await client.close();
    return;
  }
  const server = new Server(
    { name: "jongminchung-penpot", version: "1.0.0" },
    { capabilities: { tools: { listChanged: true } } },
  );
  // oxlint-disable-next-line unicorn/prefer-add-event-listener -- The MCP SDK exposes a callback property, not EventTarget.
  server.onerror = () => process.stderr.write("Penpot MCP protocol error.\n");
  server.setRequestHandler(ListToolsRequestSchema, async (request) => {
    try {
      return await client.listTools(request.params);
    } catch (error) {
      // oxlint-disable-next-line eslint/preserve-caught-error -- Raw SDK error causes can include the authenticated URL.
      throw new Error(redact(error.message));
    }
  });
  server.setRequestHandler(CallToolRequestSchema, async (request, extra) => {
    try {
      await inspectPenpot(client, config);
      return await client.callTool(request.params, undefined, {
        timeout: 110_000,
        signal: extra.signal,
      });
    } catch (error) {
      // oxlint-disable-next-line eslint/preserve-caught-error -- Raw SDK error causes can include the authenticated URL.
      throw new Error(redact(error.message));
    }
  });
  client.setNotificationHandler(ToolListChangedNotificationSchema, () =>
    server.sendToolListChanged(),
  );
  let closing = false;
  const close = async () => {
    if (closing) return;
    closing = true;
    await server.close();
    await client.close();
  };
  function handleClose() {
    void close().catch((error) => {
      process.stderr.write(
        `Penpot MCP shutdown failed: ${redact(error.message)}\n`,
      );
      process.exitCode = 1;
    });
  }
  process.once("SIGINT", handleClose);
  process.once("SIGTERM", handleClose);
  process.stdin.once("end", handleClose);
  await server.connect(new StdioServerTransport());
}

try {
  await main();
} catch (error) {
  process.stderr.write(
    `Penpot MCP startup failed: ${redactCredentials(error.message)}\n`,
  );
  process.exitCode = 1;
}
