import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import type { Nitro } from "nitro/types";
import { z } from "zod";
import { siteIds, siteOrigins, type SiteId } from "../lib/site-routing.ts";
import { pageKey } from "../start/static-pages.ts";

export const pagesDir = resolve(import.meta.dirname, "../.source/pages");

// Use the finished Start renderer so the HTML references this build's RSC and client chunks.
export async function prerender(nitro: Nitro) {
  // oxlint-disable-next-line no-underscore-dangle -- Nitro exposes the built SSR service through this hook.
  const service = nitro._serviceLoader?.("ssr");
  if (!service || !("import" in service)) throw new Error("Missing TanStack Start SSR entry");
  const {
    default: app,
  }: {
    default: { fetch(request: Request): Promise<Response> };
  } = await import(pathToFileURL(service.import).href);
  await rm(pagesDir, { recursive: true, force: true });
  await mkdir(pagesDir, { recursive: true });
  let count = 0;
  async function save(site: SiteId, path: string) {
    const url = new URL(path, siteOrigins[site]);
    if (url.origin !== siteOrigins[site]) throw new Error("Unexpected sitemap origin: " + url.href);
    const response = await app.fetch(new Request(url));
    const type = response.headers.get("content-type");
    const data = Buffer.from(await response.arrayBuffer());
    if (response.status !== 200 || !type || !data.length)
      throw new Error("Prerender failed: " + url.href + " " + response.status);
    const text = type.startsWith("image/") ? "" : data.toString();
    if (
      type.startsWith("text/html") &&
      (!text.includes('data-site="' + site + '"') || !text.includes("</html>"))
    )
      throw new Error("Incomplete page " + url.href);
    const file = [
      type,
      response.headers.get("cache-control") ?? "",
      gzipSync(data).toString("base64"),
    ].join("\n");
    await writeFile(resolve(pagesDir, pageKey(site, url)), file);
    count++;
    return text;
  }
  for (const site of siteIds) {
    const xml = await save(site, "/sitemap.xml");
    const pages = Array.from(
      xml.matchAll(/<loc>([^<]+)<\/loc>/gu),
      (m) => m[1]?.replaceAll("&amp;", "&") ?? "",
    );
    if (!pages.length) throw new Error("Empty sitemap: " + site);
    const images = new Set<string>();
    for (const page of pages) {
      const html = await save(site, page);
      for (const match of html.matchAll(/<meta property="og:image" content="([^"]+)"/gu)) {
        const image = new URL(match[1] ?? "", siteOrigins[site]);
        if (image.origin === siteOrigins[site] && image.pathname.startsWith("/og"))
          images.add(image.pathname);
      }
    }
    await save(site, "/robots.txt");
    if (site !== "home")
      for (const locale of ["ko", "en"]) await save(site, "/" + locale + "/rss.xml");
    if (site === "tech") {
      await save(site, "/llms.txt");
      for (const locale of ["ko", "en"]) {
        const base = "/" + locale + "/articles?page=";
        const { totalPages } = z
          .object({ totalPages: z.number().int().positive() })
          .parse(JSON.parse(await save(site, base + "1")));
        for (let i = 2; i <= totalPages; i++) await save(site, base + i);
      }
    }
    nitro.logger.info(site + ": " + pages.length + " pages, " + images.size + " OG images");
    for (const image of images) await save(site, image);
  }
  nitro.logger.success("Prerendered " + count + " responses");
}
