"use client";

import { Bookmark, MessageCircle, Send, UserPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EVENTS = [
  { icon: Bookmark, title: "Saved your post", note: "Carousel", tag: "Save" },
  { icon: UserPlus, title: "New follower", note: "Found you through a reel", tag: "Follow" },
  { icon: Send, title: "Shared with a friend", note: "Story", tag: "Share" },
  { icon: MessageCircle, title: "“Can you do this for us?”", note: "Direct message", tag: "Enquiry" },
];

// Place in the pile: front card, two edges showing above it, and the card that was just dismissed.
// That one slides off while still on top, then reappears at the back: its move there is not
// animated (only the fade is), so it never crosses the others.
const move = "transition-[translate,scale,background-color] duration-600 ease-out";
const PLACES = [
  `z-3 bg-mist ${move}`,
  `z-2 -translate-y-3 scale-x-94 bg-[#8d9496] ${move}`,
  "z-1 -translate-y-6 scale-x-88 bg-[#565d5f] transition-opacity duration-600 ease-out",
  "z-4 translate-y-5 bg-mist opacity-0 transition-[translate,opacity] duration-400 ease-out",
];

/** Pile of sample notifications that moves on one card at a time while it is on screen. Decorative. */
export function ActivityStack() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => setStep((s) => s + 1), 2600);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} className="relative h-20 max-tablet:h-18" aria-hidden="true">
      {EVENTS.map(({ icon: Icon, title, note, tag }, i) => {
        const place = (((i - step) % EVENTS.length) + EVENTS.length) % EVENTS.length;
        return (
          <div
            key={title}
            className={`absolute inset-0 rounded-2xl text-ink motion-reduce:transition-none ${PLACES[place]}`}
          >
            <div
              className={`flex h-full items-center gap-4 px-5 transition-opacity duration-300 max-tablet:gap-3 max-tablet:px-4 ${place === 0 ? "delay-200" : place === 3 ? "" : "opacity-0"}`}
            >
              <span className="flex size-10 flex-none items-center justify-center rounded-full bg-ink text-mist max-tablet:size-9">
                <Icon size={17} strokeWidth={1.5} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-[16px] leading-[1.2] font-normal max-tablet:text-[14.5px]">{title}</span>
                <span className="truncate text-[13px] leading-[1.2] text-ink/68">{note}</span>
              </span>
              <span className="flex-none rounded-lg border border-ink/20 px-3 py-1.5 text-[13px] leading-[1.2] font-normal max-tablet:px-2.5 max-tablet:text-[12px]">
                {tag}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
