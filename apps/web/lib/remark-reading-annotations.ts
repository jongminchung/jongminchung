import type { Root } from "mdast";
import { visit } from "unist-util-visit";
const titles = {
  NOTE: { en: "Note", ko: "참고" },
  TIP: { en: "Tip", ko: "팁" },
  IMPORTANT: { en: "Important", ko: "중요" },
  WARNING: { en: "Warning", ko: "주의" },
  CAUTION: { en: "Caution", ko: "경고" },
} as const;

/** GitHub 알림을 공유 Markdown 컴포넌트로 연결함. 코드·일반 인용문은 보존함. */
export function remarkReadingAnnotations() {
  return (tree: Root, file: { path?: string }): void => {
    const locale = /(?:^|[/\\])ko(?:[/\\])/u.test(file.path ?? "") ? "ko" : "en";
    visit(tree, (node, index, parent) => {
      if (node.type !== "blockquote" || index === undefined || !parent) return;
      const paragraph = node.children[0];
      const first = paragraph?.type === "paragraph" ? paragraph.children[0] : undefined;
      if (first?.type !== "text") return;
      const match = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*\r?\n|[ \t]*$)/u.exec(
        first.value,
      );
      if (!match) return;
      const kind = match[1] as keyof typeof titles;
      first.value = first.value.slice(match[0].length);
      if (!first.value && paragraph?.type === "paragraph") paragraph.children.shift();
      if (paragraph?.type === "paragraph" && paragraph.children.length === 0) node.children.shift();
      node.data = {
        ...node.data,
        hName: "MarkdownAlert",
        hProperties: { kind: kind.toLowerCase(), title: titles[kind][locale] },
      };
    });
  };
}
