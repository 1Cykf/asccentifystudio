import { renderPage } from "../../lib/render-page";
import { pages, routeFromSegments } from "../../lib/site";

// Every page is rendered once at build time and served as static HTML.
// Framer's runtime (in public/assets) hydrates and animates the page in the browser;
// Next.js does not wrap or hydrate these documents.
export const dynamicParams = false;

export function generateStaticParams(): { path: string[] }[] {
  return Object.keys(pages).map((route) => ({ path: route === "/" ? [] : route.slice(1).split("/") }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
): Promise<Response> {
  const route = routeFromSegments((await params).path);
  if (!route) return new Response("Not Found", { status: 404 });
  return new Response(await renderPage(route), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
