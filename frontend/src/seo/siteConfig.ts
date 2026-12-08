export const PRODUCTION_HOST = "imagecustomize.site";
export const WWW_PRODUCTION_HOST = "www.imagecustomize.site";
export const PRODUCTION_DOMAIN = `https://${PRODUCTION_HOST}`;
export const LOCAL_DEV_DOMAIN = "http://127.0.0.1:5173";
export const DEFAULT_CONTACT_EMAIL = "contact@imagecustomize.site";

export const DEFAULT_PRODUCTION_URL = PRODUCTION_DOMAIN;
export const DEFAULT_LOCAL_URL = LOCAL_DEV_DOMAIN;

export function normalizeSiteOrigin(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host === PRODUCTION_HOST || host === WWW_PRODUCTION_HOST) {
      return PRODUCTION_DOMAIN;
    }
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return trimmed;
  }
}

export function getSiteOrigin(): string {
  const envUrl = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl && envUrl.trim()) {
    return normalizeSiteOrigin(envUrl);
  }
  if (process.env.NODE_ENV === "production") {
    return PRODUCTION_DOMAIN;
  }
  return LOCAL_DEV_DOMAIN;
}
