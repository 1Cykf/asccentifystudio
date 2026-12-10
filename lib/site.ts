/** Public origin of the site, used for canonical URLs, Open Graph tags and the sitemap. */
export const SITE_URL = (process.env.SITE_URL ?? "https://asccentify-studio.com").replace(/\/+$/, "");

/**
 * Pages still served from the Framer export, and the file in `content/` each is rendered from.
 * Pages rebuilt in Next.js (app/page.tsx etc.) are removed from this list.
 */
export const pages = {
  "/about": "about.html",
  "/contact": "contact.html",
  "/pp": "pp.html",
  "/terms": "terms.html",
  "/creative-posting": "creative-posting.html",
  "/website-development": "website-development.html",
  "/app-development": "app-development.html",
  "/product-design": "product-design.html",
  "/work": "work.html",
  "/work/bsr": "work/bsr.html",
  "/work/ewm": "work/ewm.html",
  "/work/gorilla": "work/gorilla.html",
  "/work/index": "work/index.html",
  "/work/kadenco": "work/kadenco.html",
} as const;

export type Route = keyof typeof pages;

/** Pages rebuilt as Next.js routes under app/. */
export const nextPages = ["/"] as const;

/** Every public page, for the sitemap. */
export const allRoutes: string[] = [...nextPages, ...Object.keys(pages)];

export function routeFromSegments(segments: readonly string[] = []): Route | undefined {
  const pathname = `/${segments.join("/")}`;
  return pathname in pages ? (pathname as Route) : undefined;
}
