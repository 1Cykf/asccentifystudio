import type { Metadata } from "next";
import { appDevelopmentFaqs, creativePostingFaqs, websiteDevelopmentFaqs } from "./content";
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

/** Search and link-preview tags for one page, all built from the same title and description. */
const pageMetadata = (path: string, title: string, description: string, keywords: readonly string[]): Metadata => ({
  title: { absolute: title },
  description,
  keywords: [...keywords],
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    url: path,
    siteName: SITE_NAME,
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/images/brand/og.png", alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/brand/og.png"] },
});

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

export const homeMetadata = pageMetadata("/", HOME_TITLE, HOME_DESCRIPTION, HOME_KEYWORDS);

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

export const creativePostingMetadata = pageMetadata(CP_PATH, CP_TITLE, CP_DESCRIPTION, CREATIVE_POSTING_KEYWORDS);

/** Where a page sits in the site: Home > page. */
export const breadcrumbSchema = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});

type ServiceInfo = { path: string; name: string; serviceType: string; description: string; parts: readonly string[] };

/** The service itself. No address or contact claims (see the note at the top). */
const serviceSchema = ({ path, name, serviceType, description, parts }: ServiceInfo) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${path}#service`,
  name,
  serviceType,
  description,
  url: `${SITE_URL}${path}`,
  areaServed: [
    { "@type": "Place", name: "Worldwide" },
    { "@type": "City", name: "Gurugram" },
    { "@type": "Place", name: "Delhi NCR" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name,
    itemListElement: parts.map((part) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: part } })),
  },
  isPartOf: { "@id": `${SITE_URL}/#website` },
});

export const creativePostingSchema = [
  serviceSchema({
    path: CP_PATH,
    name: "Creative Posting",
    serviceType: "Social media content design and posting",
    description:
      "We learn your audience and goals, turn your brand colours, type and tone into a visual kit, then design social media creatives, plan the content calendar and publish them to Instagram, LinkedIn, Facebook, YouTube and Reddit.",
    parts: ["Discovery and goals", "Brand visual kit", "Content design, calendar and publishing"],
  }),
  breadcrumbSchema("Creative Posting", CP_PATH),
  faqSchema(creativePostingFaqs.items),
];

/* ── Website Development (/website-development) ── */

const WD_PATH = "/website-development";
const WD_TITLE = "Website Design & Development Services | Asccentify Studio";
const WD_DESCRIPTION =
  "Custom websites in Next.js, React or Webflow. See design mocks, pick one and review the build as it happens. Gurugram studio, working with brands worldwide.";

const WEBSITE_DEVELOPMENT_KEYWORDS = [
  // Global
  "website design and development services",
  "custom website development company",
  "Next.js development agency",
  "React website development services",
  "Webflow development agency",
  "business website design services",
  "SaaS landing page design",
  "startup website design agency",
  "international website development company",
  "offshore web development company India",
  // Local (Gurugram / Delhi NCR)
  "website development company in Gurugram",
  "web design agency in Gurugram",
  "web design company Gurgaon",
  "SaaS website design Gurugram",
  "startup website design Delhi NCR",
] as const;

export const websiteDevelopmentMetadata = pageMetadata(WD_PATH, WD_TITLE, WD_DESCRIPTION, WEBSITE_DEVELOPMENT_KEYWORDS);

export const websiteDevelopmentSchema = [
  serviceSchema({
    path: WD_PATH,
    name: "Website Development",
    serviceType: "Website design and development",
    description:
      "We help you choose a technology, turn your copy and assets into design mocks, refine the one you pick, then build the website in Next.js, React or Webflow while you review each version.",
    parts: ["Technology choice", "Website design mocks", "Website build, review and launch"],
  }),
  breadcrumbSchema("Website Development", WD_PATH),
  faqSchema(websiteDevelopmentFaqs.items),
];

/* ── App Development (/app-development) ── */

const AD_PATH = "/app-development";
const AD_TITLE = "Mobile App Development Services | Asccentify Studio";
const AD_DESCRIPTION =
  "iOS, Android and React Native apps. See design mocks, try test versions on your own phone and launch to the stores. Gurugram studio, working worldwide.";

const APP_DEVELOPMENT_KEYWORDS = [
  // Global
  "mobile app development services",
  "mobile app development company India",
  "React Native app development services",
  "React Native development agency",
  "cross-platform app development company",
  "iOS app development services",
  "android app development services",
  "mobile app UI UX design",
  "startup app development agency",
  "remote app development team India",
  // Local (Gurugram / Delhi NCR)
  "React Native developers Gurugram",
  "app development company Delhi NCR",
  "mobile app development company in Gurugram",
  "iOS app development Gurugram",
  "android app development Gurgaon",
] as const;

export const appDevelopmentMetadata = pageMetadata(AD_PATH, AD_TITLE, AD_DESCRIPTION, APP_DEVELOPMENT_KEYWORDS);

export const appDevelopmentSchema = [
  serviceSchema({
    path: AD_PATH,
    name: "App Development",
    serviceType: "Mobile app design and development",
    description:
      "We help you choose between React Native, iOS and Android, turn your requirements and assets into design mocks, refine the one you pick, then build the app while you test each version, and submit it to the app stores.",
    parts: ["Platform choice", "App design mocks", "App build, testing and release"],
  }),
  breadcrumbSchema("App Development", AD_PATH),
  faqSchema(appDevelopmentFaqs.items),
];
