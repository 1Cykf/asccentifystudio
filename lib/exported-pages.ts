import { readFile } from "node:fs/promises";
import path from "node:path";

export const exportedPages = {
  "/": "index.html",
  "/about": "about/index.html",
  "/contact": "contact/index.html",
  "/pp": "pp/index.html",
  "/terms": "terms/index.html",
  "/creative-posting": "creative-posting/index.html",
  "/website-development": "website-development/index.html",
  "/app-development": "app-development/index.html",
  "/product-design": "product-design/index.html",
  "/work": "work/index.html",
  "/work/bsr": "work/bsr/index.html",
  "/work/ewm": "work/ewm/index.html",
  "/work/gorilla": "work/gorilla/index.html",
  "/work/index": "work/index/index.html",
  "/work/kadenco": "work/kadenco/index.html",
} as const;

export function resolveExport(segments: readonly string[]): string | undefined {
  const pathname = `/${segments.join("/")}`.replace(/\/$/, "") || "/";
  for (const [route, file] of Object.entries(exportedPages)) {
    if (pathname === route || pathname === `/${file}`) return file;
  }
  return undefined;
}

export async function serveExport(segments: readonly string[], head = false): Promise<Response> {
  const file = resolveExport(segments);
  if (!file) return new Response("Not Found", { status: 404 });
  // The exact HTML files are listed in outputFileTracingIncludes. Avoid tracing
  // the whole workspace (including backups) for this allowlisted dynamic path.
  const bytes = await readFile(path.join(/* turbopackIgnore: true */ process.cwd(), file));
  return new Response(head ? null : new Uint8Array(bytes), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "no-cache",
    },
  });
}
