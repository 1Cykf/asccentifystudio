import type { NextConfig } from "next";

const config: NextConfig = {
  // Both URL forms existed in the export. Do not redirect or rewrite the address:
  // relative links and Framer's router must see exactly what the visitor requested.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/*": [
      "./index.html",
      "./about/index.html",
      "./contact/index.html",
      "./pp/index.html",
      "./terms/index.html",
      "./creative-posting/index.html",
      "./website-development/index.html",
      "./app-development/index.html",
      "./product-design/index.html",
      "./work/**/index.html",
    ],
  },
};

export default config;
