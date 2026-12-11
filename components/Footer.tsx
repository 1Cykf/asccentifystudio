"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, services } from "../lib/content";

const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Gurugram%2C+Haryana%2C+India";

// The footer carries data-state="hidden" until it first scrolls into view, then "visible".
const reveal =
  "transition-[opacity,translate,filter] duration-780 ease-out motion-reduce:transition-none " +
  "group-data-[state=hidden]/footer:translate-y-7 group-data-[state=hidden]/footer:opacity-0 group-data-[state=hidden]/footer:blur-[4px]";
const column = "flex min-w-0 flex-col gap-4.5";
const label =
  "w-fit border-b border-mist/14 pb-2.5 font-mono text-[14.04px] leading-[1.2] font-normal tracking-[0.22em] text-paper uppercase max-tablet:text-[11px]";
const emailLink =
  "relative inline-flex items-center pb-1.5 text-right font-headline text-[clamp(19.44px,1.45vw,25.56px)] leading-[1.15] font-light tracking-[-0.02em] text-mist transition-[color] duration-300 ease-out hover:text-paper max-desktop:text-left max-tablet:text-[17.16px] max-tablet:break-all " +
  "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-32 after:bg-current after:opacity-45 after:transition-[scale,opacity] after:duration-380 after:ease-out hover:after:scale-x-100 hover:after:opacity-100";
const link =
  "group/link relative inline-block w-fit overflow-hidden leading-[1.4] font-light whitespace-nowrap transition-[opacity,translate] duration-550 ease-out max-tablet:text-[14.5px] max-tablet:whitespace-normal";
/** Links in the columns: staggered entrance, and the others dim while one is hovered. */
const columnLink =
  "delay-(--delay) group-data-[state=hidden]/footer:-translate-y-3.5 group-data-[state=hidden]/footer:opacity-0 " +
  "group-has-[a:hover]/list:delay-0 group-has-[a:hover]/list:duration-250 group-has-[a:hover]/list:[&:not(:hover)]:opacity-35";

type LinkProps = {
  href: string;
  label: string;
  /** Position in its column; links appear one after another. */
  index?: number;
  /** Smaller text, for the bottom bar. */
  small?: boolean;
  icon?: React.ReactNode;
  external?: boolean;
};

function RollLink({ href, label, index, small, icon, external }: LinkProps) {
  const content = icon ? (
    <span className="inline-flex items-center gap-2">
      {icon}
      {label}
    </span>
  ) : (
    label
  );
  return (
    <a
      className={`${link} ${small ? "text-[13.68px]" : "text-[16.92px]"} ${index === undefined ? "" : columnLink}`}
      style={index === undefined ? undefined : ({ "--delay": `${580 + index * 120}ms` } as React.CSSProperties)}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="block text-mist/68 transition-[translate] duration-580 ease-out group-hover/link:-translate-y-[105%]">{content}</span>
      <span className="absolute top-0 left-0 block translate-y-[105%] text-paper transition-[translate] duration-580 ease-out group-hover/link:translate-y-0" aria-hidden="true">
        {content}
      </span>
    </a>
  );
}

const InstagramIcon = (
  <svg className="block size-3.75 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = (
  <svg className="block size-3.75 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  // Stagger the footer in the first time it scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight * 0.65) {
      el.dataset.state = "visible";
      return;
    }
    el.dataset.state = "hidden";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.state = "visible";
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      window.prompt("Copy the email address:", CONTACT_EMAIL);
    }
  };

  return (
    <footer ref={ref} className="group/footer relative w-full max-w-full overflow-x-clip bg-ink text-muted">
      <div className="mx-auto flex w-full max-w-[2560px] flex-col px-20 pt-16 pb-9 max-wide:px-12 max-wide:pt-14 max-wide:pb-8 max-desktop:px-10 max-desktop:pt-12 max-desktop:pb-7 max-tablet:px-6 max-tablet:pt-10">
        <div className={`${reveal} flex flex-wrap items-center justify-between gap-x-16 gap-y-7 border-b border-mist/14 pb-9 max-wide:pb-10 max-desktop:flex-col max-desktop:items-start max-desktop:gap-7 max-desktop:pb-9 max-tablet:gap-6 max-tablet:pb-8`}>
          <div className="flex min-w-0 flex-col items-start gap-3">
            <a className="inline-flex w-fit items-center gap-3 transition-opacity duration-250 ease-[ease] hover:opacity-85" href="/" aria-label="Asccentify Studio home">
              <span className="font-wordmark text-[clamp(27.9px,2.25vw,36.9px)] leading-none font-semibold tracking-[-0.025em] whitespace-nowrap text-mist">
                Asccentify Studio
              </span>
            </a>
          </div>
          <div className="flex min-w-0 flex-col items-end gap-2.5 max-desktop:items-start">
            <p className={label}>
              Direct Inquiry
            </p>
            <div className="inline-flex items-center gap-3">
              <a className={emailLink} href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer">
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                className="mb-1 inline-flex cursor-pointer items-center justify-center p-1.25 text-mist opacity-70 transition-[color,opacity,scale] duration-250 ease-out hover:scale-108 hover:text-paper hover:opacity-100 data-[copied=true]:text-paper data-[copied=true]:opacity-100"
                data-copied={copied}
                aria-label={copied ? "Copied email address" : "Copy email address"}
                title="Copy email address"
                onClick={copyEmail}
              >
                <svg className={copied ? "hidden" : "block size-4.25"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <svg className={copied ? "block size-4.25" : "hidden"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <nav className="grid w-full grid-cols-[repeat(3,minmax(0,1fr))_auto] items-start gap-x-[clamp(32px,5vw,88px)] gap-y-9 pt-11 pb-12 max-wide:gap-x-12 max-wide:pt-9.5 max-wide:pb-10.5 max-desktop:grid-cols-3 max-desktop:gap-x-8 max-desktop:pt-8.5 max-desktop:pb-9.5 max-tablet:grid-cols-[200px_minmax(0,1fr)] max-tablet:gap-x-5 max-tablet:gap-y-7 max-tablet:pt-7 max-tablet:pb-8" aria-label="Footer navigation">
          <div className={`${reveal} ${column} delay-90`}>
            <p className={label}>
              Services
            </p>
            <div className="group/list flex flex-col items-start gap-3">
              {services.map((s, i) => (
                <RollLink key={s.href} index={i} href={s.href} label={s.title} />
              ))}
            </div>
          </div>
          <div className={`${reveal} ${column} delay-170`}>
            <p className={label}>
              Studio
            </p>
            <div className="group/list flex flex-col items-start gap-3">
              <RollLink index={0} href="/" label="Home" />
              <RollLink index={1} href="/work" label="Work" />
              <RollLink index={2} href="/about" label="About" />
              <RollLink index={3} href="/contact" label="Contact" />
            </div>
          </div>
          <div className={`${reveal} ${column} delay-250 max-tablet:col-span-full`}>
            <p className={label}>
              Connect
            </p>
            <div className="group/list flex flex-col items-start gap-3">
              <RollLink index={0} href="https://www.instagram.com/asccentify.studio" label="Instagram" icon={InstagramIcon} external />
              <RollLink index={1} href="https://www.linkedin.com/company/asccentify-studio/" label="LinkedIn" icon={LinkedInIcon} external />
            </div>
          </div>
          <div className={`${reveal} flex flex-col items-end justify-between gap-5 self-stretch pb-0.5 text-right delay-250 max-desktop:col-span-full max-desktop:items-start max-desktop:justify-start max-desktop:text-left`}>
            <button type="button" className="group/top inline-flex size-9.5 cursor-pointer items-center justify-center rounded-full border border-ink/14 bg-paper text-ink transition-[translate,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:bg-paper/90" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <svg className="block size-5 group-hover/top:animate-arrow-jump-loop! group-data-[state=visible]/footer:animate-arrow-jump" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
            <div className="flex flex-col items-end gap-1.5 max-desktop:items-start">
              <p className="font-mono text-[11.16px] leading-[1.2] font-normal tracking-[0.2em] uppercase">
                Based in
              </p>
              <a
                className="group/location inline-flex cursor-pointer items-center gap-2.5 font-headline text-[clamp(18.9px,1.45vw,24.84px)] leading-[1.2] font-bold tracking-[-0.02em] whitespace-nowrap text-paper transition-[color,translate] duration-280 ease-out hover:-translate-y-px"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Gurugram, India on Google Maps"
              >
                <svg className="size-[1em] shrink-0 opacity-85 transition-[rotate] duration-500 ease-out group-hover/location:rotate-35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
                <span>Gurugram, India</span>
              </a>
            </div>
          </div>
        </nav>

        <div className={`${reveal} flex flex-col gap-5 delay-330`}>
          <div className="h-px w-full origin-left bg-mist/14 transition-[scale] delay-250 duration-900 ease-out group-data-[state=hidden]/footer:scale-x-0 motion-reduce:transition-none" />
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-6 gap-y-3 text-[13.68px] leading-[1.4] font-light max-tablet:flex max-tablet:flex-col max-tablet:items-start">
            <span>© 2026 Asccentify Studio. All rights reserved.</span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 max-tablet:justify-start max-tablet:gap-x-5 max-tablet:gap-y-2">
              <RollLink small href="/pp" label="Privacy Policy" />
              <RollLink small href="/terms" label="Terms & Conditions" />
            </div>
            <span className="justify-self-end whitespace-nowrap uppercase max-tablet:justify-self-start">SR VENTURES</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
