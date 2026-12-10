import type { MetadataRoute } from "next";
import { SITE_URL, allRoutes } from "../lib/site";

// Written to a static file at build time.
export const dynamic = "force-static";

// /work/index duplicates /work.
const EXCLUDED = new Set(["/work/index"]);

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes
    .filter((route) => !EXCLUDED.has(route))
    .map((route) => ({
      url: route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`,
      priority: route === "/" ? 1 : route.startsWith("/work/") ? 0.6 : 0.8,
    }));
}
