import { loader } from "fumadocs-core/source";
import { blogCollection, docsCollection } from "../.source/server.ts";
import { contentI18n } from "./content-i18n.ts";
import { source } from "./markdown/runtime.ts";

export const blogSource = loader({
  baseUrl: "/",
  source: source(blogCollection),
  i18n: contentI18n,
  url: (slugs, locale) => `/${locale ?? "en"}/${slugs.at(-1) ?? ""}`,
});

export const docsSource = loader({
  baseUrl: "/docs",
  source: source(docsCollection.docs, docsCollection.meta),
  i18n: contentI18n,
  url: (slugs, locale) =>
    `/${locale ?? "en"}/docs${slugs.length === 0 ? "" : `/${slugs.join("/")}`}`,
});
