/** Public origin of the site, used for canonical URLs, Open Graph tags and the sitemap. */
export const SITE_URL = (process.env.SITE_URL ?? "https://asccentify-studio.com").replace(/\/+$/, "");

/**
 * Every page of the site and the file in `content/` it is rendered from.
 * Add a route here and create its HTML file to publish a new page.
 */
export const pages = {
  "/": "index.html",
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

export function routeFromSegments(segments: readonly string[] = []): Route | undefined {
  const pathname = `/${segments.join("/")}`;
  return pathname in pages ? (pathname as Route) : undefined;
}
