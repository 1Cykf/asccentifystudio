import type { NextConfig } from "next";

const config: NextConfig = {
  // Framer's router reads the address the visitor typed, so never redirect between
  // "/about" and "/about/". Old "/about/index.html" links are served without redirecting.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/:path+/index.html", destination: "/:path+" },
    ];
  },
  async headers() {
    return [
      {
        // Images, fonts and video rarely change; let browsers and CDNs keep them for a week.
        source: "/assets/:file*.:ext(png|jpg|svg|woff2|mp4)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default config;
