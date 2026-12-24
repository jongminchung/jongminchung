import { mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { compileMarkdown } from "../lib/markdown/compiler.ts";
import { blogSchema, docsSchema, investmentSchema } from "../source.config.ts";

const root = resolve(import.meta.dirname, "..");
const target = resolve(root, ".source");
await mkdir(target, { recursive: true });
const samples = z.object({ title: z.string(), purpose: z.string(), caution: z.string() });
const meta = [];
const lines = [
  `import { entry } from '../lib/markdown/runtime.ts'
import type { BlogPostMetadata, DocsPageMetadata } from '../lib/content-model.ts'
import type { InvestmentNoteMetadata } from '../lib/invest/content.ts'`,
];
for (const [collection, folder, schema, type] of [
  ["blogCollection", "content/tech/blog", blogSchema, "BlogPostMetadata"],
  ["docs", "content/tech/docs", docsSchema, "DocsPageMetadata"],
  ["investmentCollection", "content/invest", investmentSchema, "InvestmentNoteMetadata"],
  [
    "readingSamples",
    "fixtures/reading",
    () => samples,
    "{title:string,purpose:string,caution:string}",
  ],
] as const) {
  const dir = resolve(root, folder);
  lines.push("export const " + collection + "=[");
  for (const relative of (await readdir(dir, { recursive: true })).sort()) {
    if (collection === "docs" && relative.endsWith("/meta.json")) {
      const data = JSON.parse(await readFile(resolve(dir, relative), "utf8"));
      meta.push({ type: "meta", path: relative, data });
    }
    if (!relative.endsWith(".md") || relative === "ko/k8s/tmp.md") continue;
    const path = resolve(dir, relative);
    const raw = await readFile(path, "utf8");
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(raw);
    if (!match?.[1]) throw new Error("Missing frontmatter: " + path);
    const source = raw.slice(match[0].length);
    const metadata = schema({ path, source }).parse(parse(match[1]));
    const file = collection + "-" + relative.replaceAll("/", "_") + ".json";
    if (!process.argv.includes("--incremental") || process.argv.at(-1) === path) {
      const payload = { ...(await compileMarkdown(source, path)), source };
      await writeFile(
        resolve(target, file),
        JSON.stringify(payload, (key, v) => (key === "position" ? undefined : v)),
      );
    }
    lines.push(
      `entry<${type}>(${JSON.stringify(metadata)},${JSON.stringify(relative)},${JSON.stringify(path)},async()=> (await import('./${file}',{with:{type:'json'}})).default),`,
    );
  }
  lines.push("]");
}
lines.push(
  "export const docsCollection={docs,meta:" +
    JSON.stringify(meta) +
    ' as {type:"meta",path:string,data:import("fumadocs-core/source").MetaData}[]}',
);
await writeFile(resolve(target, "server.ts"), lines.join("\n"));
