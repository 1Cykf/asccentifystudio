import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_URL, nextPages, pageTitles, pages, type Route } from "./site";

const CONTENT_DIR = path.join(process.cwd(), "content");
const PARTIALS_DIR = path.join(CONTENT_DIR, "partials");

// `<!--#include site/footer-dark-->` is replaced with content/partials/site/footer-dark.html.
const INCLUDE = /<!--#include ([\w./-]+)-->/g;
// Domain left over from the Framer template this site was built from.
const TEMPLATE_ORIGIN = "https://www.fragment.im";

async function expandIncludes(html: string): Promise<string> {
  const names = [...new Set(Array.from(html.matchAll(INCLUDE), (m) => m[1]))];
  const partials = new Map(
    await Promise.all(
      names.map(async (name) => {
        const file = path.resolve(PARTIALS_DIR, `${name}.html`);
        if (!file.startsWith(PARTIALS_DIR + path.sep)) throw new Error(`Invalid include: ${name}`);
        return [name, await readFile(file, "utf8")] as const;
      }),
    ),
  );
  // Partials are inserted exactly as written: Framer hydrates the markup inside #main,
  // so any whitespace or attribute change there would make React re-render the page.
  return html.replace(INCLUDE, (_, name: string) => partials.get(name)!);
}

/** Point canonical and social-preview URLs at the real site, as absolute URLs. */
function fixSeoUrls(html: string, route: Route): string {
  const url = `${SITE_URL}${route}`;
  return html
    .replaceAll(TEMPLATE_ORIGIN, SITE_URL)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(
      /(<meta (?:property="og:image"|name="twitter:image") content=")(\/[^"]*)(")/g,
      `$1${SITE_URL}$2$3`,
    );
}

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Swap in the page's own title for the tab, search results and social previews. */
function setTitle(html: string, route: Route): string {
  const title = escapeHtml(pageTitles[route]);
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")/g, `$1${title}$2`);
}

/**
 * Framer's client-side router knows its own copies of the pages that now live in Next.js
 * (home, contact, ...) and would swap those stale copies in when a visitor clicks a link to them.
 * This listener runs before Framer's and turns such clicks into normal full page loads.
 */
const NATIVE_LINKS_SCRIPT = `<script>(()=>{const native=new Set(${JSON.stringify(nextPages)});addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target instanceof Element&&e.target.closest("a[href]");if(!a||a.target&&a.target!=="_self")return;const u=new URL(a.getAttribute("href"),location.href);if(u.origin!==location.origin)return;const p=u.pathname.replace(/\\/+$/,"")||"/";if(!native.has(p))return;e.preventDefault();e.stopImmediatePropagation();location.assign(u.href)},true)})()</script>`;

function routeNativeLinksNormally(html: string): string {
  return html.replace("</head>", `${NATIVE_LINKS_SCRIPT}</head>`);
}

const cache = new Map<Route, Promise<string>>();

/** The complete HTML document for a route. */
export function renderPage(route: Route): Promise<string> {
  let html = cache.get(route);
  if (!html || process.env.NODE_ENV === "development") {
    html = readFile(path.join(CONTENT_DIR, pages[route]), "utf8")
      .then(expandIncludes)
      .then((doc) => routeNativeLinksNormally(setTitle(fixSeoUrls(doc, route), route)));
    cache.set(route, html);
  }
  return html;
}
