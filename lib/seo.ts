import type { Metadata } from "next";
import { SITE_URL } from "./site";

/**
 * Home page search metadata. The studio is based in Gurugram and works with clients
 * worldwide, so it targets both local (Gurugram / Delhi NCR) and global searches.
 * Local keywords are carried over from the previous site (client/lib/seo.ts) where
 * they still match a service the home page sells.
 *
 * Organization / LocalBusiness structured data is deliberately left out until
 * the Google Business Profile has its final, verified location, so name,
 * address and contact details match everywhere.
 */

const SITE_NAME = "Asccentify Studio";

const HOME_TITLE = "Global Web & App Development Agency in Gurugram | Asccentify Studio";
const HOME_DESCRIPTION =
  "Creative agency in Gurugram, India, building websites, mobile apps, UI/UX product design and social media creatives for startups and brands worldwide.";

export const HOME_KEYWORDS = [
  // Global
  "global web design agency",
  "international website development company",
  "offshore web development company India",
  "mobile app development company India",
  "remote app development team India",
  "UI UX design agency India",
  "social media creative agency India",
  // Website Development, local (from the previous site)
  "web design agency in Gurugram",
  "web design company Gurgaon",
  "website development company in Gurugram",
  "web app development agency Gurugram",
  "SaaS website design Gurugram",
  "startup website design Delhi NCR",
  // App Development, local (from the previous site)
  "mobile app development company in Gurugram",
  "android app development Gurgaon",
  "iOS app development Gurugram",
  // Product Design, local
  "UI UX design agency Gurugram",
  "product design agency Gurugram",
  "UI UX design company Delhi NCR",
  "design system agency India",
  // Creative Posting, local
  "social media creative agency Gurugram",
  "social media post design services",
  "Instagram content design agency Delhi NCR",
  "branding agency Gurugram",
  "logo design company Gurugram",
  "creative agency in Gurugram",
] as const;

export const homeMetadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [...HOME_KEYWORDS],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: "/images/brand/og.png", alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/images/brand/og.png"],
  },
};

/** Tells Google the site's name for search results. Carries no address or contact claims. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-IN",
};
