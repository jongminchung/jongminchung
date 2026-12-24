import type { Root } from "mdast";
import { describe, expect, test } from "vite-plus/test";
import { remarkReadingAnnotations } from "./remark-reading-annotations";

function quote(text: string): Root {
  return {
    type: "root",
    children: [
      {
        type: "blockquote",
        children: [{ type: "paragraph", children: [{ type: "text", value: text }] }],
      },
    ],
  };
}

describe("Markdown 읽기 주석", () => {
  for (const [kind, title] of [
    ["NOTE", "참고"],
    ["TIP", "팁"],
    ["IMPORTANT", "중요"],
    ["WARNING", "주의"],
    ["CAUTION", "경고"],
  ]) {
    test(`${kind} 표식만 제거하고 한국어 제목과 본문을 보존함`, () => {
      const tree = quote(`[!${kind}]\n본문`);
      remarkReadingAnnotations()(tree, {
        path: "/content/tech/blog/ko/example.md",
      });
      expect(tree.children[0]).toMatchObject({
        type: "blockquote",
        data: { hName: "MarkdownAlert", hProperties: { kind: kind?.toLowerCase(), title } },
        children: [{ type: "paragraph", children: [{ type: "text", value: "본문" }] }],
      });
    });
  }
  test("빈 표식 문단을 제거하고 링크·목록·코드·후속 문단을 유지함", () => {
    const tree = quote("[!NOTE]");
    const node = tree.children[0];
    if (node?.type !== "blockquote") throw new Error("Expected quote");
    const content: typeof node.children = [
      {
        type: "paragraph",
        children: [
          {
            type: "link",
            url: "/en/docs",
            children: [{ type: "text", value: "Docs" }],
          },
        ],
      },
      {
        type: "list",
        ordered: false,
        children: [
          {
            type: "listItem",
            children: [
              {
                type: "paragraph",
                children: [{ type: "text", value: "step" }],
              },
            ],
          },
        ],
      },
      { type: "code", lang: "md", value: "> [!WARNING]" },
    ];
    node.children.push(...content);
    remarkReadingAnnotations()(tree, {
      path: "content/invest/en/notes/example.md",
    });
    expect(tree.children[0]).toMatchObject({
      data: { hProperties: { kind: "note", title: "Note" } },
      children: content,
    });
  });
  test("일반 인용·알 수 없는 종류·동일 행 본문·코드는 변환하지 않음", () => {
    for (const text of [
      "일반 인용",
      "[!OTHER]\n본문",
      "[!NOTE] same line",
      "prefix [!NOTE]\n본문",
    ]) {
      const tree = quote(text);
      const before = structuredClone(tree);
      remarkReadingAnnotations()(tree, {});
      expect(tree).toEqual(before);
    }
  });
});
