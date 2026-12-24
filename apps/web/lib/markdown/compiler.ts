import { remarkGfm, remarkHeading, remarkStructure, rehypeCode } from "fumadocs-core/mdx-plugins";
import type { Root } from "mdast";
import remarkDirective from "remark-directive";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { VFile } from "vfile";
import { kinds } from "../../visualizations/models.ts";
import { remarkKrokiUrl } from "../remark-kroki-url.ts";
import { remarkReadingAnnotations } from "../remark-reading-annotations.ts";

const directives = new Map<string, [string, string[]]>([
  ["callout", ["Callout", ["title", "type"]]],
  ["key-points", ["KeyPoints", ["title"]]],
  ["card", ["Card", ["title", "href", "description"]]],
  ["cards", ["Cards", []]],
  ["step", ["Step", []]],
  ["steps", ["Steps", []]],
  ["video", ["VideoEmbed", ["id", "title"]]],
  ["excalidraw", ["ExcalidrawAssetDiagram", ["ariaLabel", "caption", "src"]]],
  ["c4-architecture-map", ["C4ArchitectureMap", ["level", "locale"]]],
  ["arc42-coverage-map", ["Arc42CoverageMap", ["locale"]]],
  ["observability-pipeline-flow", ["ObservabilityPipelineFlow", ["locale"]]],
  ["platform-convergence-flow", ["PlatformConvergenceFlow", ["locale"]]],
  ["telemetry-storage-lifecycle", ["TelemetryStorageLifecycle", ["locale"]]],
  ["code-example", ["CodeExample", []]],
  ["code-notes", ["CodeNotes", []]],
  ["code-note", ["CodeNote", ["lines"]]],
  ["comparison", ["Comparison", ["title"]]],
  ["comparison-item", ["ComparisonItem", ["title"]]],
  ["expected-result", ["ExpectedResult", ["title"]]],
  ["glossary", ["Glossary", []]],
  ["term", ["Term", ["id"]]],
  ["definition", ["Definition", []]],
  ["details", ["Details", []]],
  ["summary", ["Summary", []]],
  ["mark", ["Highlight", []]],
  ["kbd", ["kbd", []]],
  ["strong", ["strong", []]],
  ["sup", ["sup", []]],
  ["simulation", ["Simulation", ["type", "steps", "rows", "page-size"]]],
]);
function annotations() {
  return (tree: Root, file: VFile) => {
    const links: { href: string }[] = [];
    visit(tree, (node, index, parent) => {
      if (node.type === "link" || node.type === "definition") links.push({ href: node.url });
      if (
        node.type === "html" &&
        /^<br\s*\/?>$/i.test(node.value) &&
        parent &&
        index !== undefined
      ) {
        parent.children[index] = { type: "break" };
        return;
      }
      if (
        node.type !== "leafDirective" &&
        node.type !== "containerDirective" &&
        node.type !== "textDirective"
      )
        return;
      const spec = directives.get(node.name);
      const attrs = node.attributes ?? {};
      if (node.type === "textDirective" && !spec && parent && index !== undefined) {
        parent.children[index] = {
          type: "text",
          value: String(file).slice(node.position?.start.offset, node.position?.end.offset),
        };
        return;
      }
      if (!spec || Object.keys(attrs).some((key) => !spec[1].includes(key)))
        file.fail("Invalid directive or attributes: " + node.name, node);
      const props: Record<string, string> = {};
      for (const [key, value] of Object.entries(attrs)) if (value != null) props[key] = value;
      if (props.href) links.push({ href: props.href });
      if (node.name === "key-points") {
        const list = node.children[0];
        if (
          node.type !== "containerDirective" ||
          !props.title ||
          node.children.length !== 1 ||
          list?.type !== "list"
        )
          file.fail("Expected one key points list", node);
        list.children.forEach((item, i) => {
          item.data = {
            hName: "KeyPoint",
            hProperties: { number: String(i + 1).padStart(2, "0") },
          };
        });
      }
      if (node.name === "simulation") {
        const kind = props.type;
        const size = Number(props["page-size"] ?? 5);
        const rows = Number(props.rows ?? 20);
        if (
          node.type !== "leafDirective" ||
          !kinds.some((value) => value === kind) ||
          (kind === "flow"
            ? !props.steps ||
              props.steps.split("|").length < 2 ||
              props.steps.split("|").some((label) => !label.trim())
            : props.steps !== undefined) ||
          (kind !== "pagination" &&
            (props.rows !== undefined || props["page-size"] !== undefined)) ||
          !Number.isInteger(size) ||
          size < 1 ||
          size > 10 ||
          !Number.isInteger(rows) ||
          rows < 3 * size ||
          rows > 500
        )
          file.fail("Invalid simulation settings", node);
        props.locale = file.path.includes("/ko/") ? "ko" : "en";
      }
      node.data = { hName: spec[0], hProperties: props };
    });
    Object.assign(file.data, { links });
  };
}
const compiler = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkDirective)
  .use(annotations)
  .use(remarkReadingAnnotations)
  .use(remarkKrokiUrl)
  .use(remarkHeading)
  .use(remarkStructure)
  .use(remarkRehype)
  .use(rehypeCode, {
    addLanguageClass: true,
    tokenizeTimeLimit: 5000,
    fallbackLanguage: "plaintext",
    langAlias: { excalidraw: "plaintext" },
    themes: { light: "github-light", dark: "github-dark" },
  });
export async function compileMarkdown(value: string, path: string) {
  const file = new VFile({ value, path });
  const tree = await compiler.run(compiler.parse(file), file);
  visit(tree, "element", (node) => {
    if (node.tagName === "KeyPoints" && node.children[0]?.type === "element")
      node.children = node.children[0].children;
    if (["Summary", "Term", "CodeNote"].includes(node.tagName) && node.children.length === 1) {
      const p = node.children[0];
      if (p?.type === "element" && p.tagName === "p") node.children = p.children;
    }
  });
  return {
    tree,
    toc: file.data.toc ?? [],
    structuredData: file.data.structuredData ?? { contents: [], headings: [] },
    extractedReferences: file.data.links as { href: string }[],
  };
}
