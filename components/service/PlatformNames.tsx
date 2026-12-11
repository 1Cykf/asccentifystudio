"use client";

import { useEffect, useRef, useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaReddit, FaYoutube } from "react-icons/fa6";

const LOGOS = {
  Instagram: FaInstagram,
  LinkedIn: FaLinkedin,
  Facebook: FaFacebook,
  YouTube: FaYoutube,
  Reddit: FaReddit,
};
export type Platform = keyof typeof LOGOS;

/**
 * One line of a heading where each platform (logo and name) rolls up into the next while it is on
 * screen. Hidden from screen readers, so list the names in visually hidden text beside it.
 */
export function PlatformNames({ names }: { names: readonly Platform[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => setStep((s) => s + 1), 2200);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  const current = step % names.length;
  const previous = step === 0 ? -1 : (step - 1) % names.length;

  return (
    // The padding (cancelled by the margin) keeps letters like "g" from being cut off by the clipping.
    <span ref={ref} className="-my-[0.12em] grid overflow-hidden py-[0.12em]" aria-hidden="true">
      {names.map((name, i) => {
        const Logo = LOGOS[name];
        return (
          <span
            key={name}
            className={`col-start-1 row-start-1 flex items-center gap-[0.16em] whitespace-nowrap ${
              i === current
                ? "transition-transform duration-700 ease-out"
                : i === previous
                  ? "[transform:translateY(-125%)] transition-transform duration-700 ease-out"
                  : "invisible [transform:translateY(125%)]"
            }`}
          >
            <Logo className="size-[0.62em] flex-none" />
            {name}.
          </span>
        );
      })}
    </span>
  );
}
