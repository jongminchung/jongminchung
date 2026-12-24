import type { Source, PageData, MetaData } from "fumadocs-core/source";
import { toJsxRuntime, type Components } from "hast-util-to-jsx-runtime";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import type { compileMarkdown } from "./compiler.ts";
import type { MarkdownComponents } from "./types.ts";
type Payload = Awaited<ReturnType<typeof compileMarkdown>> & { source: string };
export function entry<T extends object>(
  metadata: T,
  path: string,
  fullPath: string,
  read: () => Promise<unknown>,
) {
  const load = async () => {
    const { tree, toc, structuredData, extractedReferences, source } = (await read()) as Payload;
    return {
      body: ({ components }: { components: MarkdownComponents }) =>
        toJsxRuntime(tree, { Fragment, jsx, jsxs, components: components as Partial<Components> }),
      toc,
      structuredData,
      extractedReferences,
      source,
    };
  };
  return {
    ...metadata,
    info: { path, fullPath },
    load,
    structuredData: async () => (await load()).structuredData,
    getText: async (_format: "raw") => (await load()).source,
  };
}
export function source<T extends PageData & { info: { path: string } }>(
  entries: T[],
  meta: { type: "meta"; path: string; data: MetaData }[] = [],
): Source<{ pageData: T; metaData: MetaData }> {
  return {
    files: [
      ...meta,
      ...entries.map((data) => ({ type: "page" as const, path: data.info.path, data })),
    ],
  };
}
