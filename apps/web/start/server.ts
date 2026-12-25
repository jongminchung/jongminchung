import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { isSharedAssetPath, localeCookieName, selectLocale } from "#lib/site-routing";
import { GET as health } from "../app/(system)/healthz/route";
import { serveEndpoint } from "./endpoints";
import { isInternalPath, requestSite } from "./request";
import { responseHeaders } from "./response-headers";

export default createServerEntry({
  async fetch(request, options) {
    const url = new URL(request.url);
    const { pathname } = url;
    const site = requestSite(request);
    const headers = responseHeaders(site, url);
    const legacy = /^(\/(?:tech\/articles|invest)\/[^/]+)\.(?:light|dark)\.png$/u.exec(pathname);
    if (legacy) {
      headers.set("Location", `${legacy[1]}.png${url.search}`);
      return new Response(null, { status: 308, headers });
    }
    if (
      isInternalPath(pathname) ||
      (site === null && pathname !== "/healthz" && !isSharedAssetPath(pathname))
    ) {
      return new Response(null, { status: 404, headers });
    }

    if (site && pathname === "/") {
      const cookieName = localeCookieName(site);
      const cookie = request.headers
        .get("cookie")
        ?.split(";")
        .map((value) => value.trim())
        .find((value) => value.startsWith(`${cookieName}=`))
        ?.slice(cookieName.length + 1);
      url.pathname = `/${selectLocale(cookie, request.headers.get("accept-language"))}`;
      const requestHost = request.headers.get("host");
      if (requestHost) url.host = requestHost;
      headers.set("Location", url.href);
      headers.set("Cache-Control", "private, no-cache");
      headers.set("Vary", "Cookie, Accept-Language");
      return new Response(null, { status: 307, headers });
    }

    const response =
      pathname === "/healthz"
        ? health()
        : (site && (await serveEndpoint(site, request, pathname))) ||
          (await handler.fetch(request, options));
    const result = new Response(request.method === "HEAD" ? null : response.body, response);
    headers.forEach((value, name) => {
      if (name === "set-cookie") result.headers.append(name, value);
      else result.headers.set(name, value);
    });
    return result;
  },
});
