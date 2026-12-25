import {
  localeFromPath,
  localeCookieName,
  normalizeHost,
  type SiteId,
} from "../lib/site-routing.ts";
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=()",
};

export function responseHeaders(site: SiteId | null, url: URL) {
  const headers = new Headers(securityHeaders);
  const locale = localeFromPath(url.pathname);
  if (site && locale) {
    const host = normalizeHost(url.host);
    const local =
      host === "localhost" || host.endsWith(".localhost") || host === "127.0.0.1" || host === "::1";
    headers.set("Content-Language", locale);
    headers.set(
      "Set-Cookie",
      `${localeCookieName(site)}=${locale}; Max-Age=31536000; Path=/; HttpOnly; SameSite=Lax${local ? "" : "; Secure"}`,
    );
  }
  return headers;
}
