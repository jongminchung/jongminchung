import { readdirSync } from "node:fs";
import { projectRoot } from "./penpot-connection.mjs";
import { foundationTokens } from "./penpot-tokens.mjs";

export function readDesignTokens(config) {
  return Object.fromEntries(
    Object.entries(foundationTokens({ designSystem: config })).map(
      ([set, values]) => [
        set,
        Object.entries(values).map(([name, { $type, $value }]) => ({
          name,
          type: $type,
          value: $value,
        })),
      ],
    ),
  );
}

export function designDifferences(config, design, tokens) {
  const missingColors = [];
  const mismatchedColors = [];
  for (const [set, values] of Object.entries(tokens)) {
    const actual = new Map(
      design.tokenSets
        .find(({ name }) => name === set)
        ?.tokens.map((token) => [token.name, token]),
    );
    for (const { name, value, type } of values) {
      const token = actual.get(name);
      if (!token) missingColors.push(`${set}/${name}`);
      else if (
        token.type !== type ||
        token.value.toLowerCase() !== value.toLowerCase()
      )
        mismatchedColors.push(`${set}/${name}`);
    }
  }
  const codeFiles = readdirSync(
    new URL(`${config.componentDirectory}/`, projectRoot),
  ).filter((name) => name.endsWith(".tsx"));
  const mappedFiles = new Set(
    config.componentAssets.map(({ source }) => source),
  );
  const unmappedComponents = codeFiles.filter((name) => !mappedFiles.has(name));
  const missingAssets = config.componentAssets.filter(
    ({ source, path, name }) =>
      !codeFiles.includes(source) ||
      !design.componentAssets.some(
        (asset) => asset.path === path && asset.name === name,
      ),
  );
  const missingFoundationPage = !design.pages.some(
    ({ id }) => id === config.penpotPageId,
  );
  const missingComponentsPage = !design.pages.some(
    ({ id }) => id === config.penpotComponentsPageId,
  );
  return {
    missingColors,
    mismatchedColors,
    unmappedComponents,
    missingAssets,
    missingFoundationPage,
    missingComponentsPage,
  };
}

export async function syncDesignTokens(client, config, tokens) {
  const response = await client.callTool({
    name: "execute_code",
    arguments: {
      code: `
        if (penpot.currentFile?.id !== ${JSON.stringify(config.penpotFileId)}) {
          throw new Error("Wrong Penpot file.");
        }
        const sets = new Map(penpot.library.local.tokens.sets.map(set => [set.name, set]));
        const changes = [];
        for (const [setName, specs] of Object.entries(${JSON.stringify(tokens)})) {
          const set = sets.get(setName);
          if (!set) throw new Error("Import the configured Penpot token set first: " + setName);
          const current = new Map(set.tokens.map(token => [token.name, token]));
          for (const spec of specs) {
            const token = current.get(spec.name);
            if (token && token.type !== spec.type) throw new Error("Token type differs: " + spec.name);
            if (!token || token.value.toLowerCase() !== spec.value.toLowerCase()) {
              changes.push({ set, setName, spec, token });
            }
          }
        }
        return changes.map(({ set, setName, spec, token }) => {
          if (token) token.value = spec.value;
          else set.addToken(spec);
          return setName + "/" + spec.name;
        });
      `,
    },
  });
  if (response.isError)
    throw new Error("Penpot could not synchronize the foundation colors.");
  const result = JSON.parse(
    response.content.find((item) => item.type === "text")?.text ?? "{}",
  ).result;
  if (!Array.isArray(result))
    throw new Error(
      "Penpot did not confirm synchronization of the foundation colors.",
    );
  return result;
}
