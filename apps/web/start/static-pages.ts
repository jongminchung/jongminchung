import type { SiteId } from "../lib/site-routing.ts";

// Encode the whole URL instead of letting storage normalize paths or query keys.
export function pageKey(site: SiteId, url: URL) {
  return site + "-" + Buffer.from(url.pathname + url.search).toString("base64url") + ".txt";
}

export function canServePage(request: Request, url: URL) {
  if (!["GET", "HEAD"].includes(request.method) || request.headers.has("x-tsr-serverfn"))
    return false;
  if (url.search && !/^\/(ko|en)\/articles\?page=[1-9]\d*$/u.test(url.pathname + url.search))
    return false;
  return (
    /^\/(?:ko|en|og)(?:\/|$)/u.test(url.pathname) ||
    ["/robots.txt", "/sitemap.xml", "/llms.txt"].includes(url.pathname)
  );
}
