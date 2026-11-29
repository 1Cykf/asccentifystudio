import { serveExport } from "../../lib/exported-pages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ path?: string[] }> };

// Return the original document bytes, including head, styles and script ordering.
// Framer remains the sole client renderer; Next/React never hydrate this document.
export async function GET(_request: Request, context: RouteContext): Promise<Response> {
  return serveExport((await context.params).path ?? []);
}

export async function HEAD(_request: Request, context: RouteContext): Promise<Response> {
  return serveExport((await context.params).path ?? [], true);
}
