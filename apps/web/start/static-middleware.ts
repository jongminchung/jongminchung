import { gunzipSync } from "node:zlib";
import { defineMiddleware } from "nitro";
import { useKV } from "nitro/kv";
import { requestSite } from "./request";
import { responseHeaders } from "./response-headers";
import { canServePage, pageKey } from "./static-pages";

// oxlint-disable-next-line import/no-default-export -- Nitro loads the default middleware export.
export default defineMiddleware(async (event) => {
  const request = event.req;
  const url = new URL(request.url);
  if (!canServePage(request, url)) return undefined;
  const site = requestSite(request);
  if (!site) return undefined;
  const stored = await useKV<string>("assets:pages").getItem(pageKey(site, url));
  if (!stored) return undefined;
  const [contentType, cacheControl, body] = stored.split("\n");
  if (!contentType || !body) throw new Error("Invalid prerendered page");
  const headers = responseHeaders(site, url);
  headers.set("Content-Type", contentType);
  if (cacheControl) headers.set("Cache-Control", cacheControl);
  headers.set("X-Page-Render", "static");
  return new Response(request.method === "HEAD" ? null : gunzipSync(Buffer.from(body, "base64")), {
    headers,
  });
});
