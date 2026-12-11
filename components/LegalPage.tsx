import type { Metadata } from "next";
import { CONTACT_EMAIL, GMAIL_COMPOSE } from "../lib/content";
import type { LegalDocument } from "../lib/legal";
import { Footer } from "./Footer";
import { ScrollEffects } from "./ScrollEffects";
import { SiteNav } from "./SiteNav";
import { eyebrow, pageWidth } from "./ui";

const WEBSITE = "https://asccentify-studio.com";
// Capturing groups keep the matched addresses in the result of split().
const ADDRESSES = new RegExp(`(${CONTACT_EMAIL}|${WEBSITE})`);

const link = "text-title underline decoration-mist/30 underline-offset-4 transition-colors duration-300 hover:decoration-mist [overflow-wrap:anywhere]";
const columns = "grid grid-cols-[minmax(240px,0.78fr)_minmax(0,1.45fr)] gap-x-14 gap-y-5 max-laptop:grid-cols-1";
const copy = "max-w-[72ch] text-[17px] leading-[1.65] font-light text-mist/82 max-tablet:text-[16px]";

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
    openGraph: { type: "website", url: path, title: metaTitle, description: metaDescription, images: "/images/brand/og.png" },
    twitter: { card: "summary_large_image", title: metaTitle, description: metaDescription },
  };
}

/** Privacy Policy and Terms & Conditions: title, intro, then one ruled row per section (heading left, text right). */
export function LegalPage({ title, updated, intro, sections }: LegalDocument) {
  return (
    <>
      <ScrollEffects />
      <SiteNav />

      <main className={`${pageWidth} relative z-1 pt-36 pb-12 max-tablet:pt-28 max-tablet:pb-6`}>
        <p className={eyebrow}>Legal</p>
        <h1 className="mt-6 font-headline text-[clamp(36px,4.2vw,63px)] leading-[1.08] font-extralight tracking-[-0.02em] max-tablet:mt-4.5">{title}</h1>

        <div className={`${columns} mt-14 pb-16 max-laptop:mt-8 max-tablet:pb-10`}>
          {updated && <p className="text-[15px] leading-[1.75] font-light text-muted">Last updated: {updated}</p>}
          <p className={`${copy} laptop:col-start-2`}>
            <Linked text={intro} />
          </p>
        </div>

        {sections.map(({ heading, body }) => (
          <section key={heading} className={`${columns} border-t border-mist/16 py-12 max-tablet:py-8`}>
            <h2 className="font-headline text-[26px] leading-[1.25] font-extralight tracking-[-0.015em] text-title max-tablet:text-[22px]">{heading}</h2>
            <div className="flex flex-col gap-5 max-tablet:gap-4">
              {body.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i} className={copy}>
                    <Linked text={block} />
                  </p>
                ) : (
                  <ul key={i} className={`${copy} flex list-disc flex-col gap-2 pl-5 marker:text-mist/40`}>
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}
