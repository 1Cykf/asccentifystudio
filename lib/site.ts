/** Public origin of the site, used for canonical URLs, Open Graph tags and the sitemap. */
export const SITE_URL = (process.env.SITE_URL ?? "https://asccentify-studio.com").replace(/\/+$/, "");

/**
 * Pages still served from the Framer export, and the file in `content/` each is rendered from.
 * Pages rebuilt in Next.js (app/page.tsx etc.) are removed from this list.
 */
export const pages = {
  "/about": "about.html",
  "/pp": "pp.html",
  "/terms": "terms.html",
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

/** Browser-tab, search-result and share titles for the Framer pages (replacing the export's "Page · Brand" ones). */
export const pageTitles: Record<Route, string> = {
  "/about": "About Us | Asccentify Studio",
  "/pp": "Privacy Policy | Asccentify Studio",
  "/terms": "Terms & Conditions | Asccentify Studio",
  "/website-development": "Website Design & Development Services | Asccentify Studio",
  "/app-development": "Mobile App Development Services | Asccentify Studio",
  "/product-design": "UI/UX & Product Design Services | Asccentify Studio",
  "/work": "Our Work & Case Studies | Asccentify Studio",
  "/work/bsr": "Black Swan Resilience: Brand & Website Case Study | Asccentify Studio",
  "/work/ewm": "EWM: Rebrand & Website Case Study | Asccentify Studio",
  "/work/gorilla": "Gorilla: Visual Identity Case Study | Asccentify Studio",
  "/work/index": "Project Index | Asccentify Studio",
  "/work/kadenco": "Kadenco: Visual Identity Case Study | Asccentify Studio",
};

/** Pages rebuilt as Next.js routes under app/. */
export const nextPages = ["/", "/contact", "/creative-posting"] as const;

/** Every public page, for the sitemap. */
export const allRoutes: string[] = [...nextPages, ...Object.keys(pages)];

export function routeFromSegments(segments: readonly string[] = []): Route | undefined {
  const pathname = `/${segments.join("/")}`;
  return pathname in pages ? (pathname as Route) : undefined;
}
