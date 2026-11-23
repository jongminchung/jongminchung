type Image =
  | string
  | { url: string; width?: number; height?: number; alt?: string };
type Social = {
  title?: string;
  description?: string;
  images?: readonly Image[];
};
export type Metadata = {
  metadataBase?: URL;
  title?: string | { absolute: string } | { default: string; template: string };
  description?: string;
  alternates?: {
    canonical?: string;
    languages?: Record<string, string>;
    types?: Record<string, string>;
  };
  robots?: { index: boolean; follow: boolean } | undefined;
  openGraph?: Social & {
    type?: string;
    siteName?: string;
    url?: string;
    locale?: string;
    alternateLocale?: readonly string[];
    publishedTime?: string;
    modifiedTime?: string;
    authors?: readonly string[];
    tags?: readonly string[];
  };
  twitter?: Social & { card?: string };
};

export namespace MetadataRoute {
  export type Sitemap = Array<{
    url: string;
    lastModified?: string | undefined;
    alternates?: { languages: Record<string, string> } | undefined;
  }>;
}

export function pageHead(origin: string, defaults: Metadata, page: Metadata) {
  const absolute = (path: string) => new URL(path, origin).href;
  const values = { ...defaults, ...page };
  const title =
    typeof values.title === "string"
      ? page.title &&
        typeof defaults.title === "object" &&
        "template" in defaults.title
        ? defaults.title.template.replace("%s", values.title)
        : values.title
      : values.title &&
        ("absolute" in values.title
          ? values.title.absolute
          : values.title.default);
  const meta: Array<
    | { title: string }
    | { name: string; content: string }
    | { property: string; content: string }
  > = [];
  const links: Array<{
    rel: string;
    href: string;
    hrefLang?: string;
    type?: string;
  }> = [];
  const name = (name: string, content?: string) => {
    if (content) meta.push({ name, content });
  };
  const property = (property: string, content?: string) => {
    if (content) meta.push({ property, content });
  };

  if (title) meta.push({ title });
  name("description", values.description);
  if (values.robots) {
    name(
      "robots",
      [
        values.robots.index ? "index" : "noindex",
        values.robots.follow ? "follow" : "nofollow",
      ].join(", "),
    );
  }
  const { alternates, openGraph, twitter } = values;
  if (alternates?.canonical)
    links.push({ rel: "canonical", href: absolute(alternates.canonical) });
  for (const [hrefLang, href] of Object.entries(alternates?.languages ?? {})) {
    links.push({ rel: "alternate", hrefLang, href: absolute(href) });
  }
  for (const [type, href] of Object.entries(alternates?.types ?? {})) {
    links.push({ rel: "alternate", type, href: absolute(href) });
  }

  if (openGraph) {
    property("og:title", openGraph.title);
    property("og:description", openGraph.description);
    property("og:type", openGraph.type);
    property("og:site_name", openGraph.siteName);
    property("og:url", openGraph.url && absolute(openGraph.url));
    property("og:locale", openGraph.locale);
    for (const locale of openGraph.alternateLocale ?? [])
      property("og:locale:alternate", locale);
    property("article:published_time", openGraph.publishedTime);
    property("article:modified_time", openGraph.modifiedTime);
    for (const author of openGraph.authors ?? [])
      property("article:author", author);
    for (const tag of openGraph.tags ?? []) property("article:tag", tag);
    for (const image of openGraph.images ?? []) {
      property(
        "og:image",
        absolute(typeof image === "string" ? image : image.url),
      );
      if (typeof image === "object") {
        property("og:image:width", image.width?.toString());
        property("og:image:height", image.height?.toString());
        property("og:image:alt", image.alt);
      }
    }
  }
  if (twitter) {
    name("twitter:card", twitter.card);
    name("twitter:title", twitter.title ?? openGraph?.title ?? title);
    name(
      "twitter:description",
      twitter.description ?? openGraph?.description ?? values.description,
    );
    for (const image of twitter.images ?? []) {
      name(
        "twitter:image",
        absolute(typeof image === "string" ? image : image.url),
      );
      if (typeof image === "object") name("twitter:image:alt", image.alt);
    }
  }
  return { meta, links };
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function sitemapResponse(entries: MetadataRoute.Sitemap) {
  const urls = entries.map(({ url, lastModified, alternates }) => {
    const links = Object.entries(alternates?.languages ?? {})
      .map(
        ([locale, href]) =>
          `<xhtml:link rel="alternate" hreflang="${escapeXml(locale)}" href="${escapeXml(href)}"/>`,
      )
      .join("");
    return `<url><loc>${escapeXml(url)}</loc>${lastModified ? `<lastmod>${escapeXml(lastModified)}</lastmod>` : ""}${links}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
