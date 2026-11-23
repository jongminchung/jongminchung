import type { Metadata } from "#start/metadata";
import {
  createOgImageHref,
  createTechArticleImageHref,
  type ContentManifestEntry,
  type Locale,
} from "../content-model.ts";
import { alternateLocale, getLocaleProtocol } from "../locale.ts";
import { siteOrigins } from "../site-routing.ts";
import { getTechMessages } from "./copy.ts";

/** Tech 페이지의 canonical·hreflang·공유 메타데이터를 생성함 */
export function techPageMetadata({
  title,
  description,
  locale,
  canonical,
  alternatePaths,
  imageId,
  article,
}: {
  readonly title: string;
  readonly description: string;
  readonly locale: Locale;
  readonly canonical: string;
  readonly alternatePaths: Record<Locale, string>;
  readonly imageId: string;
  readonly article?: ContentManifestEntry;
}): Metadata {
  const protocol = getLocaleProtocol(locale);
  const image =
    article?.contentType === "blog"
      ? {
          url: createTechArticleImageHref(article.id),
          width: 1536,
          height: 1024,
          alt: title,
        }
      : {
          url: createOgImageHref(locale, imageId),
          width: 1200,
          height: 630,
          alt: `${title} · Engineering Notes`,
        };
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { ...alternatePaths, "x-default": alternatePaths.en },
      types: { "application/rss+xml": `/${locale}/rss.xml` },
    },
    openGraph: {
      type: article === undefined ? "website" : "article",
      title,
      description,
      locale: protocol.openGraph,
      alternateLocale: [getLocaleProtocol(alternateLocale(locale)).openGraph],
      url: canonical,
      images: [image],
      ...(article === undefined
        ? {}
        : {
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            authors: [siteOrigins.home],
            tags: article.tags,
          }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Blog index 메타데이터를 생성함 */
export function blogIndexMetadata(locale: Locale): Metadata {
  const copy = getTechMessages(locale).metadata;
  return techPageMetadata({
    title: copy.blogTitle,
    description: copy.blogDescription,
    locale,
    canonical: `/${locale}`,
    alternatePaths: { ko: "/ko", en: "/en" },
    imageId: "blog",
  });
}
