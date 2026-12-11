// Builds the deployable site into out/ for Cloudflare (see wrangler.jsonc):
//   bun run build
// 1. `next build` exports the Next.js pages (app/page.tsx, ...), sitemap.xml, robots.txt and public/ into out/.
// 2. The pages still on the Framer export are rendered by the same code `next dev` uses.
import { spawnSync } from "node:child_process";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderPage } from "../lib/render-page";
import { allRoutes, pages, type Route } from "../lib/site";

const OUT = path.join(process.cwd(), "out");

/**
 * Where each page is written. Cloudflare serves out/about.html at /about
 * (html_handling: "drop-trailing-slash" in wrangler.jsonc).
 * /work/index gets its own folder so it does not become the page for /work.
 */
function outputFile(route: Route): string {
  if (route === "/work/index") return "work/index/index.html";
  return `${route.slice(1)}.html`;
}

async function write(file: string, content: string): Promise<void> {
  const target = path.join(OUT, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

await rm(OUT, { recursive: true, force: true });
const next = spawnSync("bunx", ["--bun", "next", "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1", NEXT_TELEMETRY_DISABLED: "1" },
});
if (next.status !== 0) process.exit(next.status ?? 1);
// Placeholder export of the Framer route (see app/[...path]/route.ts); the real page is written below.
await rm(path.join(OUT, "about"), { force: true });
// Cloudflare-only files: _headers, _redirects and the 404 page.
await cp(path.join(process.cwd(), "cloudflare"), OUT, { recursive: true });

for (const route of Object.keys(pages) as Route[]) {
  await write(outputFile(route), await renderPage(route));
}

console.log(`Built ${allRoutes.length} pages into out/`);
