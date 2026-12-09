// Builds the deployable site into out/ for Cloudflare (see wrangler.jsonc):
//   bun run build
// Pages are rendered by the same code `next dev` uses, so local and deployed HTML match.
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { renderPage } from "../lib/render-page";
import { pages, type Route } from "../lib/site";

const OUT = path.join(process.cwd(), "out");

/**
 * Where each page is written. Cloudflare serves out/about.html at /about
 * (html_handling: "drop-trailing-slash" in wrangler.jsonc).
 * /work/index gets its own folder so it does not become the page for /work.
 */
function outputFile(route: Route): string {
  if (route === "/") return "index.html";
  if (route === "/work/index") return "work/index/index.html";
  return `${route.slice(1)}.html`;
}

async function write(file: string, content: string): Promise<void> {
  const target = path.join(OUT, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

await rm(OUT, { recursive: true, force: true });
await cp(path.join(process.cwd(), "public"), OUT, { recursive: true });
// Cloudflare-only files: _headers and the 404 page.
await cp(path.join(process.cwd(), "cloudflare"), OUT, { recursive: true });

for (const route of Object.keys(pages) as Route[]) {
  await write(outputFile(route), await renderPage(route));
}

const urls = sitemap()
  .map((e) => `<url><loc>${escapeXml(e.url)}</loc>${e.priority != null ? `<priority>${e.priority}</priority>` : ""}</url>`)
  .join("\n");
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

const { rules, sitemap: sitemapUrl } = robots();
const rule = Array.isArray(rules) ? rules[0] : rules;
await write("robots.txt", `User-Agent: ${rule.userAgent}\nAllow: ${rule.allow}\n\nSitemap: ${sitemapUrl}\n`);

console.log(`Built ${Object.keys(pages).length} pages into out/`);
