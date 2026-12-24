import { inflateSync } from "node:zlib";
import type { Root } from "mdast";
import { describe, expect, test } from "vite-plus/test";
import { remarkKrokiUrl } from "./remark-kroki-url.ts";

function transform(tree: Root): Root {
  remarkKrokiUrl({ server: "https://example.com/" })(tree);
  return tree;
}

describe("remarkKrokiUrl", () => {
  test("creates a reversible Kroki GET URL without fetching the diagram", () => {
    const diagram = "Alice -> Bob: hello";
    const tree = transform({
      type: "root",
      children: [
        {
          type: "code",
          lang: "plantuml",
          meta: 'alt="Request flow"',
          value: diagram,
        },
      ],
    });
    const image = tree.children[0];
    const url = image?.type === "image" ? image.url : undefined;
    if (typeof url !== "string") throw new Error("Kroki URL is missing");
    const encoded = url.split("/").at(-1);

    expect(encoded).toBeDefined();
    expect(inflateSync(Buffer.from(encoded ?? "", "base64url")).toString("utf8")).toBe(diagram);
    expect(image).toMatchObject({
      type: "image",
      alt: "Request flow",
      data: { hProperties: { loading: "lazy" } },
    });
  });

  test("leaves unrelated code blocks unchanged", () => {
    const code = {
      type: "code" as const,
      lang: "typescript",
      value: "const value = 1;",
    };
    const tree = transform({ type: "root", children: [code] });

    expect(tree.children[0]).toEqual(code);
  });

  test("normalizes existing Kroki Markdown images without changing their URL", () => {
    const url = "https://example.com/plantuml/svg/already-encoded";
    const tree = transform({
      type: "root",
      children: [{ type: "image", alt: "Existing diagram", url }],
    });

    expect(tree.children[0]).toMatchObject({ type: "image", alt: "Existing diagram", url });
  });
});
