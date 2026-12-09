import { PRODUCTION_DOMAIN, PRODUCTION_HOST, WWW_PRODUCTION_HOST } from "./siteConfig";

/**
 * Legacy and commonly-requested trust/support slugs permanently redirected
 * directly to their canonical destination in a single 301 hop.
 */
export const LEGACY_PATH_REDIRECTS: Readonly<Record<string, string>> = {
  "/contact-us": "/contact",
  "/about-us": "/about",
  "/privacy-policy": "/privacy",
  "/legal": "/terms",
  "/impressum": "/contact",
  "/imprint": "/contact",
  "/support": "/contact",
  "/team": "/about",
  "/help": "/contact",
};

function cleanPathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.replace(/\/+$/, "") || "/" : pathname;
}

function firstHeaderValue(value: string | null | undefined): string {
  if (!value) return "";
  return value.split(",")[0]?.trim() ?? "";
}

function extractHostname(hostHeader: string | null | undefined): string {
  const first = firstHeaderValue(hostHeader);
  if (!first) return "";
  return first.replace(/:\d+$/, "").toLowerCase();
}

export function resolvePermanentRedirect(input: {
  requestUrl: string;
  hostHeader?: string | null;
  forwardedHostHeader?: string | null;
  forwardedProtoHeader?: string | null;
}): string | null {
  const url = new URL(input.requestUrl);
  const forwardedHostRaw = firstHeaderValue(input.forwardedHostHeader);
  const directHostRaw = firstHeaderValue(input.hostHeader);
  const forwardedHost = extractHostname(forwardedHostRaw);
  const directHost = extractHostname(directHostRaw) || url.hostname.toLowerCase();
  const effectiveHost = forwardedHost || directHost;

  const isWwwProduction = effectiveHost === WWW_PRODUCTION_HOST;
  const isApexProduction = effectiveHost === PRODUCTION_HOST;
  const normalizedPath = cleanPathname(url.pathname);
  const mappedPath = LEGACY_PATH_REDIRECTS[normalizedPath.toLowerCase()];

  if (!isWwwProduction && !mappedPath) {
    return null;
  }

  let targetBase: string;
  if (isWwwProduction || isApexProduction) {
    targetBase = PRODUCTION_DOMAIN;
  } else {
    const proto = firstHeaderValue(input.forwardedProtoHeader) || url.protocol.replace(":", "");
    const hostWithPort = forwardedHostRaw || directHostRaw || url.host;
    targetBase = `${proto}://${hostWithPort}`;
  }

  const targetPath = mappedPath ?? url.pathname;
  return `${targetBase}${targetPath}${url.search}`;
}
