import type { NextConfig } from "next";

// `bun run dev` serves everything through Next. `bun run build` (scripts/build-static.ts) sets
// STATIC_EXPORT=1 to export the Next.js pages as static HTML into out/, then adds the pages
// still on the Framer export. Cloudflare serves out/ (see wrangler.jsonc).
const isExport = process.env.STATIC_EXPORT === "1";

const config: NextConfig = {
  poweredByHeader: false,
  ...(isExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : {
        // Framer's router reads the address as typed, so don't redirect between "/about" and "/about/".
        skipTrailingSlashRedirect: true,
        async rewrites() {
          return [
            { source: "/index.html", destination: "/" },
            { source: "/:path+/index.html", destination: "/:path+" },
          ];
        },
      }),
};

export default config;
