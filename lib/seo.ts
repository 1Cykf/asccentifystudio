import type { Metadata } from "next";
import { creativePostingFaqs } from "./content";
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

export const SITE_NAME = "Asccentify Studio";

const HOME_TITLE = "Global Web & App Development Agency in Gurugram | Asccentify Studio";
const HOME_DESCRIPTION =
  "Creative agency in Gurugram, India, building websites, mobile apps, UI/UX product design and social media creatives for startups and brands worldwide.";

const HOME_KEYWORDS = [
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

/** Questions and answers on a page. Pass exactly what the page shows. */
export const faqSchema = (items: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

/* ── Creative Posting (/creative-posting) ── */

const CP_PATH = "/creative-posting";
const CP_TITLE = "Social Media Creative & Posting Services | Asccentify Studio";
const CP_DESCRIPTION =
  "We plan, design and post your social media creatives on Instagram, LinkedIn, Facebook, YouTube and Reddit. Gurugram studio, working with brands worldwide.";

const CREATIVE_POSTING_KEYWORDS = [
  // Global
  "social media creative agency",
  "social media post design services",
  "social media content creation services",
  "Instagram post design services",
  "Instagram reels and carousel design",
  "LinkedIn post design services",
  "Facebook post design services",
  "YouTube content design services",
  "Reddit content services",
  "social media management agency India",
  "branded social media templates",
  "content calendar planning services",
  // Local (Gurugram / Delhi NCR)
  "social media creative agency Gurugram",
  "social media marketing agency Gurgaon",
  "Instagram content design agency Delhi NCR",
  "social media post design Gurugram",
  "creative agency in Gurugram",
] as const;

export const creativePostingMetadata: Metadata = {
  title: { absolute: CP_TITLE },
  description: CP_DESCRIPTION,
  keywords: [...CREATIVE_POSTING_KEYWORDS],
  alternates: { canonical: CP_PATH },
  openGraph: {
    type: "website",
    url: CP_PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: CP_TITLE,
    description: CP_DESCRIPTION,
    images: [{ url: "/images/brand/og.png", alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: CP_TITLE,
    description: CP_DESCRIPTION,
    images: ["/images/brand/og.png"],
  },
};

/** Where a page sits in the site: Home > page. */
export const breadcrumbSchema = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});

/** The service itself, where the page sits in the site, and its FAQ. No address or contact claims (see the note at the top). */
export const creativePostingSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${CP_PATH}#service`,
    name: "Creative Posting",
    serviceType: "Social media content design and posting",
    description:
      "We learn your audience and goals, turn your brand colours, type and tone into a visual kit, then design social media creatives, plan the content calendar and publish them to Instagram, LinkedIn, Facebook, YouTube and Reddit.",
    url: `${SITE_URL}${CP_PATH}`,
    areaServed: [
      { "@type": "Place", name: "Worldwide" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "Place", name: "Delhi NCR" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Creative Posting",
      itemListElement: ["Discovery and goals", "Brand visual kit", "Content design, calendar and publishing"].map(
        (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }),
      ),
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  },
  breadcrumbSchema("Creative Posting", CP_PATH),
  faqSchema(creativePostingFaqs.items),
];

/* ── Website Development (/website-development) ── */

const WD_PATH = "/website-development";
const WD_TITLE = "Website Design & Development Services | Asccentify Studio";
const WD_DESCRIPTION =
  "Fast, responsive websites designed and built to explain what you do and make contact easy. Gurugram studio, working with startups and brands worldwide.";

export const websiteDevelopmentMetadata: Metadata = {
  title: { absolute: WD_TITLE },
  description: WD_DESCRIPTION,
  alternates: { canonical: WD_PATH },
  openGraph: {
    type: "website",
    url: WD_PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: WD_TITLE,
    description: WD_DESCRIPTION,
    images: [{ url: "/images/brand/og.png", alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: WD_TITLE,
    description: WD_DESCRIPTION,
    images: ["/images/brand/og.png"],
  },
};

export const websiteDevelopmentSchema = breadcrumbSchema("Website Development", WD_PATH);
