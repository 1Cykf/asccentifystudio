"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";

const START = 1280;
const format = (n: number) => Math.round(n).toLocaleString("en-US");

const circle =
  "flex size-13 flex-none items-center justify-center overflow-hidden rounded-full border-2 border-card not-first:-ml-4 max-desktop:size-11 max-desktop:not-first:-ml-3.5 " +
  "transition-[scale,opacity] duration-500 ease-out group-data-wait/people:scale-60 group-data-wait/people:opacity-0 motion-reduce:transition-none";
const pop = (i: number) => ({ transitionDelay: `${i * 130}ms` });

/**
 * Sample count of returning users that runs up when it scrolls into view and then keeps climbing,
 * over a row of faces that pop in. Decorative: the number is not a claim about a real app.
 */
export function ReturningPeople() {
  const box = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    const out = number.current;
    if (!el || !out || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let timer = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };

    const run = () => {
      const began = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - began) / 1800));
        out.textContent = format(START * (1 - (1 - t) ** 3));
        if (t < 1) {
          frame = requestAnimationFrame(tick);
          return;
        }
        let count = START;
        timer = window.setInterval(() => {
          count += 1 + Math.floor(Math.random() * 3);
          out.textContent = format(count);
        }, 900);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        stop();
        el.toggleAttribute("data-wait", !entry.isIntersecting);
        if (entry.isIntersecting) run();
        else out.textContent = format(0);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={box} className="group/people flex h-[160px] flex-col justify-between" aria-hidden="true">
      <div>
        <span className="flex items-center gap-3">
          <span ref={number} className="font-headline text-[58px] leading-none font-extralight tracking-[-0.03em] text-title tabular-nums max-desktop:text-[46px]">
            {format(START)}
          </span>
          <span className="flex size-7 flex-none items-center justify-center rounded-full bg-mist text-ink max-desktop:size-6">
            <ArrowUp size={15} strokeWidth={1.75} />
          </span>
        </span>
        <span className="mt-2 block text-[13px] leading-[1.2] text-mist/72">came back this month</span>
      </div>
      <div className="flex">
        {[1, 2, 3, 4].map((n, i) => (
          <span key={n} className={`${circle} bg-[#1a1e20]`} style={pop(i)}>
            <img
              className="size-full object-cover object-[center_20%]"
              src={`/images/team/avatar-${n}.webp`}
              alt=""
              width={52}
              height={52}
              loading="lazy"
              decoding="async"
            />
          </span>
        ))}
        <span className={`${circle} bg-mist text-[14px] font-normal text-ink max-desktop:text-[13px]`} style={pop(4)}>
          +1k
        </span>
      </div>
    </div>
  );
}
