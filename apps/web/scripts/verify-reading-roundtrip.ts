import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import { readingSamples } from "../.source/server.ts";
import { compileMarkdown } from "../lib/markdown/compiler.ts";
import { entry } from "../lib/markdown/runtime.ts";
const components = Object.fromEntries(
  [
    "Highlight",
    "MarkdownAlert",
    "Details",
    "Summary",
    "Glossary",
    "Term",
    "Definition",
    "CodeExample",
    "CodeNotes",
    "CodeNote",
    "Comparison",
    "ComparisonItem",
    "ExpectedResult",
  ].map((name) => [name, "reading-" + name.toLowerCase()]),
);
assert.equal(readingSamples.length, 16);
for (const sample of readingSamples) {
  const original = await readFile(sample.info.fullPath, "utf8");
  const { source, body } = await sample.load();
  assert.equal(source, original.slice(original.indexOf("---", 3) + 4));
  const copy = entry({}, sample.info.path, sample.info.fullPath, () =>
    compileMarkdown(source, sample.info.fullPath),
  );
  assert.equal(
    renderToStaticMarkup((await copy.load()).body({ components })),
    renderToStaticMarkup(body({ components })),
    sample.info.path,
  );
}
console.log("Verified all 16 Markdown source exports and recompilations.");
