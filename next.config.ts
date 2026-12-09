import type { NextConfig } from "next";

// Used by `bun run dev`. Production is the static build in out/ deployed to Cloudflare
// (see scripts/build-static.ts and wrangler.jsonc).
const config: NextConfig = {
  // Framer's router reads the address as typed, so don't redirect between "/about" and "/about/".
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/:path+/index.html", destination: "/:path+" },
    ];
  },
};

export default config;
