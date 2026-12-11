import { renderPage } from "../../lib/render-page";
import { pages, routeFromSegments } from "../../lib/site";

// Pages still on the Framer export (see lib/site.ts). Each is rendered once at build time and
// served as static HTML; Framer's runtime (in public/assets) hydrates it in the browser.
// The home page is a real Next.js page (app/page.tsx) and is not handled here.
export const dynamicParams = false;

export function generateStaticParams(): { path: string[] }[] {
  // The static build writes these pages itself (scripts/build-static.ts). The export needs at least
  // one entry, so it gets a single placeholder that the build script deletes.
  if (process.env.STATIC_EXPORT === "1") return [{ path: ["about"] }];
  return Object.keys(pages).map((route) => ({ path: route.slice(1).split("/") }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const route = routeFromSegments((await params).path);
  if (!route) return new Response("Not Found", { status: 404 });
  return new Response(await renderPage(route), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
