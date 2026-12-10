"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, services } from "../lib/content";

const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Gurugram%2C+Haryana%2C+India";

type LinkProps = {
  href: string;
  label: string;
  className: string;
  icon?: React.ReactNode;
  external?: boolean;
};

function RollLink({ href, label, className, icon, external }: LinkProps) {
  const content = icon ? (
    <span className="asc-footer-link-inner">
      {icon}
      {label}
    </span>
  ) : (
    label
  );
  return (
    <a className={className} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className="asc-footer-link-text">{content}</span>
      <span className="asc-footer-link-clone" aria-hidden="true">
        {content}
      </span>
    </a>
  );
}

const InstagramIcon = (
  <svg className="asc-footer-social-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = (
  <svg className="asc-footer-social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const palette = {
  "--asc-footer-border": "rgba(201, 208, 210, 0.32)",
  "--asc-footer-subdivider": "rgba(201, 208, 210, 0.14)",
  "--asc-copy-fg": "#c9d0d2",
  "--asc-copy-hover-fg": "#ffffff",
  "--asc-top-btn-fg": "#c9d0d2",
  "--asc-top-btn-hover-fg": "#ffffff",
  color: "#8d9496",
  backgroundColor: "#000000",
} as React.CSSProperties;

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  // Stagger the footer in the first time it scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight * 0.65) {
      el.setAttribute("data-asc-visible", "true");
      return;
    }
    el.setAttribute("data-asc-anim", "true");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute("data-asc-visible", "true");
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

  const link = "asc-footer-link asc-footer-link--dark";

  return (
    <footer ref={ref} className="asc-footer" style={palette}>
      <div className="asc-footer-inner">
        <div className="asc-footer-top asc-reveal asc-reveal-1">
          <div className="asc-footer-anchor">
            <a className="asc-footer-logo" href="/" aria-label="Asccentify Studio home">
              <span className="asc-footer-wordmark" style={{ color: "#c9d0d2" }}>
                Asccentify Studio
              </span>
            </a>
          </div>
          <div className="asc-footer-inquiry">
            <p className="asc-footer-label" style={{ color: "#ffffff" }}>
              Direct Inquiry
            </p>
            <div className="asc-email-row">
              <a className="asc-footer-email-big asc-footer-email-big--dark" href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer">
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                className="asc-copy-btn"
                data-copied={copied}
                aria-label={copied ? "Copied email address" : "Copy email address"}
                title="Copy email address"
                onClick={copyEmail}
              >
                <svg className="asc-icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <svg className="asc-icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <nav className="asc-footer-nav" aria-label="Footer navigation">
          <div className="asc-footer-col asc-reveal asc-reveal-2">
            <p className="asc-footer-label" style={{ color: "#ffffff" }}>
              Services
            </p>
            <div className="asc-footer-list">
              {services.map((s) => (
                <RollLink key={s.href} className={link} href={s.href} label={s.title} />
              ))}
            </div>
          </div>
          <div className="asc-footer-col asc-reveal asc-reveal-3">
            <p className="asc-footer-label" style={{ color: "#ffffff" }}>
              Studio
            </p>
            <div className="asc-footer-list">
              <RollLink className={link} href="/" label="Home" />
              <RollLink className={link} href="/work" label="Work" />
              <RollLink className={link} href="/about" label="About" />
              <RollLink className={link} href="/contact" label="Contact" />
            </div>
          </div>
          <div className="asc-footer-col asc-footer-col-connect asc-reveal asc-reveal-4">
            <p className="asc-footer-label" style={{ color: "#ffffff" }}>
              Connect
            </p>
            <div className="asc-footer-list">
              <RollLink className={link} href="https://www.instagram.com/asccentify.studio" label="Instagram" icon={InstagramIcon} external />
              <RollLink className={link} href="https://www.linkedin.com/company/asccentify-studio/" label="LinkedIn" icon={LinkedInIcon} external />
            </div>
          </div>
          <div className="asc-footer-location-corner asc-reveal asc-reveal-4">
            <button type="button" className="asc-footer-top-btn" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <svg className="asc-footer-top-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
            <div className="asc-footer-location-meta">
              <p className="asc-footer-based-in" style={{ color: "#8d9496" }}>
                Based in
              </p>
              <a
                className="asc-footer-location asc-footer-location--dark"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Gurugram, India on Google Maps"
                style={{ color: "#ffffff" }}
              >
                <svg className="asc-footer-compass" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
                <span>Gurugram, India</span>
              </a>
            </div>
          </div>
        </nav>

        <div className="asc-footer-bottom asc-reveal asc-reveal-5">
          <div className="asc-footer-divider" />
          <div className="asc-footer-meta" style={{ color: "#8d9496" }}>
            <span>© 2026 Asccentify Studio. All rights reserved.</span>
            <div className="asc-footer-meta-links">
              <RollLink className={`${link} asc-footer-legal-link`} href="/pp" label="Privacy Policy" />
              <RollLink className={`${link} asc-footer-legal-link`} href="/terms" label="Terms & Conditions" />
            </div>
            <span className="asc-footer-ventures">SR VENTURES</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
