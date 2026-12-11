import type { Metadata, Viewport } from "next";
import { CONTACT_EMAIL, GMAIL_COMPOSE } from "../lib/content";
import type { LegalDocument } from "../lib/legal";
import { SITE_NAME, breadcrumbSchema } from "../lib/seo";
import { Footer } from "./Footer";
import { ScrollEffects } from "./ScrollEffects";
import { SiteNav } from "./SiteNav";
import { eyebrow, pageWidth, sectionHeading } from "./ui";

const WEBSITE = "https://asccentify-studio.com";
// Capturing groups keep the matched addresses in the result of split().
const ADDRESSES = new RegExp(`(${CONTACT_EMAIL}|${WEBSITE})`);

const link = "text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-300 hover:decoration-ink focus-visible:outline-ink [overflow-wrap:anywhere]";
const columns = "grid grid-cols-[minmax(240px,0.78fr)_minmax(0,1.45fr)] gap-x-14 gap-y-5 max-laptop:grid-cols-1";
const copy = "max-w-[72ch] text-[17px] leading-[1.65] font-light text-ink/76 max-tablet:text-[16px]";

/** Text with the studio's email and web address turned into links. */
function Linked({ text }: { text: string }) {
  return text.split(ADDRESSES).map((part, i) => {
    if (part === CONTACT_EMAIL) return <a key={i} className={link} href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer">{part}</a>;
    if (part === WEBSITE) return <a key={i} className={link} href={part}>{part}</a>;
    return part;
  });
}

export function legalMetadata({ path, metaTitle, metaDescription }: LegalDocument): Metadata {
  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      title: metaTitle,
      description: metaDescription,
      images: [{ url: "/images/brand/og.png", alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title: metaTitle, description: metaDescription, images: ["/images/brand/og.png"] },
  };
}

/** Browser bar colour on phones, to match the white page. */
export const legalViewport: Viewport = { themeColor: "#ffffff" };

// Puts the nav in its dark-on-white colours before the first paint; ScrollEffects takes over from there.
const navOnWhite = `document.documentElement.setAttribute("data-over-light","")`;

/** White page for Privacy Policy and Terms & Conditions: title, intro, then one ruled row per section (heading left, text right). */
export function LegalPage({ path, title, updated, intro, sections }: LegalDocument) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: navOnWhite }} />
      <ScrollEffects light />
      <SiteNav />

      <main className="relative z-1 bg-paper text-ink" data-nav-theme="light">
        <div className={`${pageWidth} pt-36 pb-12 max-tablet:pt-28 max-tablet:pb-6`}>
          <p className={eyebrow}>Legal</p>
          <h1 className={`mt-6 ${sectionHeading} max-tablet:mt-4.5`}>{title}</h1>

          <div className={`${columns} mt-14 pb-16 max-laptop:mt-8 max-tablet:pb-10`}>
            {updated && <p className="text-[15px] leading-[1.75] font-light text-ink/60">Last updated: {updated}</p>}
            <p className={`${copy} laptop:col-start-2`}>
              <Linked text={intro} />
            </p>
          </div>

          {sections.map(({ heading, body }) => (
            <section key={heading} className={`${columns} border-t border-ink/14 py-12 max-tablet:py-8`}>
              <h2 className="font-headline text-[26px] leading-[1.25] font-extralight tracking-[-0.015em] max-tablet:text-[22px]">{heading}</h2>
              <div className="flex flex-col gap-5 max-tablet:gap-4">
                {body.map((block, i) =>
                  typeof block === "string" ? (
                    <p key={i} className={copy}>
                      <Linked text={block} />
                    </p>
                  ) : (
                    <ul key={i} className={`${copy} flex list-disc flex-col gap-2 pl-5 marker:text-ink/40`}>
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(title, path)) }} />
    </>
  );
}
