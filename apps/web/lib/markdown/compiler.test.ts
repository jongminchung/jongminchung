import { expect, it } from "vite-plus/test";
import { compileMarkdown } from "./compiler";
it("compiles only explicit simulation directives", async () => {
  const { tree } = await compileMarkdown(
    '::simulation{type="cache"}\n\n`::simulation{type="cache"}`',
    "/ko/example.md",
  );
  expect(tree.children[0]).toMatchObject({
    type: "element",
    tagName: "Simulation",
    properties: { type: "cache", locale: "ko" },
  });
  expect(tree.children[2]).toMatchObject({
    type: "element",
    tagName: "p",
    children: [{ tagName: "code" }],
  });
});
it("reports the source of invalid declarations", async () => {
  for (const invalid of [
    "::unknown",
    '::simulation{type="missing"}',
    '::simulation{type="queue" onload="foo"}',
    '::simulation{type="pagination" rows="2"}',
    '::simulation{type="flow"}',
  ]) {
    await expect(compileMarkdown(invalid, "/en/test.md")).rejects.toMatchObject({
      line: 1,
      file: "/en/test.md",
    });
  }
});
