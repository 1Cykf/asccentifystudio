import type { MetadataRoute } from "next";
import { SITE_URL, pages } from "../lib/site";

// /work/index duplicates /work.
const EXCLUDED = new Set(["/work/index"]);

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages)
    .filter((route) => !EXCLUDED.has(route))
    .map((route) => ({
      url: route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`,
      priority: route === "/" ? 1 : route.startsWith("/work/") ? 0.6 : 0.8,
    }));
}
