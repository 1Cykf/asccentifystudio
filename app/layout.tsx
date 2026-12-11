import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SectionDots } from "../components/SectionDots";
import { SITE_URL } from "../lib/site";
import "../styles/globals.css";

// Root layout for the pages rebuilt in Next.js. Pages still on the Framer export are
// served whole by app/[...path]/route.ts and never use this layout.

const stackText = localFont({
  src: [
    { path: "./fonts/stack-sans-text-300.woff2", weight: "300" },
    { path: "./fonts/stack-sans-text-400.woff2", weight: "400" },
    { path: "./fonts/stack-sans-text-500.woff2", weight: "500" },
  ],
  variable: "--face-text",
  display: "swap",
});

const stackHeadline = localFont({
  src: [
    { path: "./fonts/stack-sans-headline-200.woff2", weight: "200" },
    { path: "./fonts/stack-sans-headline-400.woff2", weight: "400" },
  ],
  variable: "--face-headline",
  display: "swap",
});

const fragmentMono = localFont({
  src: "./fonts/fragment-mono-400.woff2",
  weight: "400",
  variable: "--face-mono",
  display: "swap",
});

// The "Asccentify Studio" wordmark.
const wordmark = localFont({
  src: "./fonts/poppins-600.woff2",
  weight: "600",
  variable: "--face-wordmark",
  display: "swap",
  preload: false,
});

const description =
  "Creative agency delivering creative posting, website development, app development and product design.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Asccentify Studio | Creative & Development Agency",
    template: "%s | Asccentify Studio",
  },
  description,
  icons: { icon: "/images/brand/favicon.png", apple: "/images/brand/favicon.png" },
  openGraph: {
    type: "website",
    title: "Asccentify Studio | Creative & Development Agency",
    description,
    images: "/images/brand/og.png",
  },
  twitter: { card: "summary_large_image" },
  robots: { "max-image-preview": "large" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

// Turns on the scroll-reveal styles only when JavaScript runs, so content is never hidden without it.
const revealFlag = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // No visible page scrollbar: the page still scrolls, and the section dots show where you are.
    <html
      lang="en"
      className={`bg-ink [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${stackText.variable} ${stackHeadline.variable} ${fragmentMono.variable} ${wordmark.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealFlag }} />
      </head>
      <body className="bg-ink font-sans font-light text-mist antialiased [html[data-menu-open]_&]:overflow-hidden">
        {children}
        <SectionDots />
      </body>
    </html>
  );
}
