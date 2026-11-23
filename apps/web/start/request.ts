import {
  isSharedAssetPath,
  isVercelDeploymentHost,
  normalizeHost,
  parseLocalSiteOverride,
  resolveSite,
  siteIds,
} from "#lib/site-routing";

export function requestSite(request: Request) {
  const host = normalizeHost(
    request.headers.get("host") ?? new URL(request.url).host,
  );
  return (
    resolveSite(
      host,
      parseLocalSiteOverride(
        process.env.NODE_ENV,
        process.env.JAMIE_LOCAL_SITE,
      ),
    ) ?? (isVercelDeploymentHost(host) ? "tech" : null)
  );
}

export function isInternalPath(pathname: string) {
  return (
    !isSharedAssetPath(pathname) &&
    ["sites", ...siteIds].some(
      (site) => pathname === `/${site}` || pathname.startsWith(`/${site}/`),
    )
  );
}
