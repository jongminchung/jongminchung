import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { projectRoot, readPenpotConfig } from "./penpot-connection.mjs";

export function foundationTokens(config) {
  const { tokenFile, foundationTokenSet, darkFoundationTokenSet } =
    config.designSystem;
  const css = readFileSync(new URL(tokenFile, projectRoot), "utf8");
  const selectors = {
    [foundationTokenSet]: ":where(:root)",
    [darkFoundationTokenSet]: ':where(:root[data-theme="dark"])',
  };

  return Object.fromEntries(
    Object.entries(selectors).map(([name, selector]) => {
      const declarations = css
        .split(selector)[1]
        ?.match(/^\s*\{([^}]+)\}/u)?.[1];
      if (!declarations)
        throw new Error(`Missing ${name} token declarations in ${tokenFile}.`);
      const colors = Array.from(
        declarations.matchAll(/--([\w-]+):\s*#([\da-f]{6}|[\da-f]{3})\s*;/giu),
        ([, name, hex]) => [
          name,
          {
            $type: "color",
            $value: `#${(hex.length === 3 ? Array.from(hex, (digit) => digit + digit).join("") : hex).toLowerCase()}`,
          },
        ],
      );
      if (!colors.length)
        throw new Error(`Missing ${name} foundation colors in ${tokenFile}.`);
      return [name, Object.fromEntries(colors)];
    }),
  );
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const sets = foundationTokens(readPenpotConfig());
  const [light, dark] = Object.keys(sets);
  const themes = [
    {
      name: "Light",
      group: "Foundation",
      selectedTokenSets: { [light]: "enabled" },
    },
    {
      name: "Dark",
      group: "Foundation",
      selectedTokenSets: { [light]: "source", [dark]: "enabled" },
    },
  ];
  process.stdout.write(
    JSON.stringify(
      { ...sets, $themes: themes, $metadata: { tokenSetOrder: [light, dark] } },
      null,
      2,
    ) + "\n",
  );
}
