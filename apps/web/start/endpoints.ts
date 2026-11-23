import type { SiteId } from "#lib/site-routing";
import { localeFromPath } from "#lib/site-routing";
import { sitemapResponse } from "./metadata";

const robots = {
  home: () => import("../app/(home)/home/robots.txt/route"),
  invest: () => import("../app/(invest)/invest/robots.txt/route"),
  tech: () => import("../app/(tech)/tech/robots.txt/route"),
};
const sitemaps = {
  home: () => import("../app/(home)/home/sitemap"),
  invest: () => import("../app/(invest)/invest/sitemap"),
  tech: () => import("../app/(tech)/tech/sitemap"),
};

export async function serveEndpoint(
  site: SiteId,
  request: Request,
  pathname: string,
) {
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  const [, first, second, ...rest] = pathname.split("/");
  const locale = localeFromPath(pathname);
  if (pathname === "/robots.txt") return (await robots[site]()).GET();
  if (pathname === "/sitemap.xml")
    return sitemapResponse(await (await sitemaps[site]()).default());
  if (site === "home" && pathname === "/og")
    return (await import("../app/(home)/home/og/route")).GET();
  if (site === "tech" && pathname === "/llms.txt")
    return (await import("../app/(tech)/tech/llms.txt/route")).GET();
  if (site === "tech" && first === "og" && second && rest.length) {
    return (await import("../app/(tech)/tech/og/[locale]/[...slug]/route")).GET(
      request,
      {
        params: Promise.resolve({
          locale: second,
          slug: rest.map(decodeURIComponent),
        }),
      },
    );
  }
  if (!locale || rest.length) return undefined;
  const context = { params: Promise.resolve({ locale }) };
  if (second === "rss.xml") {
    if (site === "tech")
      return (await import("../app/(tech)/tech/[locale]/rss.xml/route")).GET(
        request,
        context,
      );
    if (site === "invest")
      return (
        await import("../app/(invest)/invest/[locale]/rss.xml/route")
      ).GET(request, context);
  }
  if (site === "tech" && second === "articles") {
    return (await import("../app/(tech)/tech/[locale]/articles/route")).GET(
      request,
      context,
    );
  }
  if (site === "tech" && second === "search") {
    return (await import("../app/(tech)/tech/[locale]/search/route")).GET(
      request,
      context,
    );
  }
  return undefined;
}
