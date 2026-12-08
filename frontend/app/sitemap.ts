import type { MetadataRoute } from "next";

import { getRouteLastModified, SITEMAP_PATHS } from "../src/seo/metadata";
import { getSiteOrigin } from "../src/seo/siteConfig";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  return SITEMAP_PATHS.map((path) => ({
    url: `${origin}${path === "/" ? "/" : path}`,
    lastModified: getRouteLastModified(path),
    changeFrequency: path === "/" || path === "/portrait" || path.startsWith("/blog") ? "weekly" : "monthly",
    priority: path === "/" ? 1.0 : path === "/portrait" ? 0.9 : path.startsWith("/blog") ? 0.8 : 0.6,
  }));
}
