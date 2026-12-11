import { Bookmark, Heart, MessageCircle, Send } from "lucide-react";
import { pageWidth } from "../ui";
import { ActivityStack } from "./ActivityStack";
import { SectionHead } from "./SectionHead";

type ImpactProps = { eyebrow: string; heading: string; lede: string };

const tile = "rounded-2xl max-tablet:rounded-[14px]";
const textTile = `${tile} border p-7 max-desktop:p-6 max-tablet:p-5`;
// The two small tiles share rows (drawing, title, text), so both titles and texts start level.
const smallTile = `${textTile} row-span-3 grid grid-cols-1 grid-rows-subgrid border-mist/14 bg-card`;
const tileTitle =
  "font-headline text-[26px] leading-[1.2] font-light tracking-[-0.01em] max-desktop:text-[22px] max-tablet:text-[21px]";
const tileCopy = "mt-3 text-[15.5px] leading-[1.6] font-light max-desktop:text-[14.5px]";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/** Posts we designed for Backend Engineer, in three offset columns. */
const POST_COLUMNS = [
  { posts: [1, 4, 7, 10], offset: "-translate-y-[7%]" },
  { posts: [2, 3, 8, 11], offset: "translate-y-[2%]" },
  { posts: [5, 6, 9, 12], offset: "-translate-y-[11%]" },
];

function PostWall() {
  return (
    <div
      className={`${tile} relative min-h-150 overflow-hidden bg-card max-laptop:min-h-130 max-tablet:min-h-110`}
      data-reveal
    >
      <div
        className="absolute -inset-x-[8%] -top-[6%] grid rotate-[-6deg] grid-cols-3 gap-4 blur-[6px] max-tablet:gap-2.5 max-tablet:blur-[4px]"
        role="img"
        aria-label="Instagram posts we designed for Backend Engineer"
      >
        {POST_COLUMNS.map(({ posts, offset }) => (
          <div key={offset} className={`flex flex-col gap-4 max-tablet:gap-2.5 ${offset}`}>
            {posts.map((n) => (
              <img
                key={n}
                className="w-full rounded-xl max-tablet:rounded-lg"
                src={`/images/posts/backendengineer-${n}.webp`}
                alt=""
                width={512}
                height={640}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-ink/40" />
      {/* pt-6 balances the two card edges that show above the front card. */}
      <div className="absolute inset-0 flex items-center px-7 pt-6 max-desktop:px-6 max-tablet:px-4">
        <div className="mx-auto w-full max-w-120">
          <ActivityStack />
        </div>
      </div>
    </div>
  );
}

const formats = [
  { name: "Reels", swatch: "bg-mist", fill: "fill-mist", area: "M0 112C90 106 190 92 320 62V120H0Z" },
  { name: "Carousels", swatch: "bg-[#7d8486]", fill: "fill-[#7d8486]", area: "M0 104C90 96 190 74 320 36V120H0Z" },
  { name: "Stories", swatch: "bg-[#3c4143]", fill: "fill-[#3c4143]", area: "M0 98C90 88 190 60 320 18V120H0Z" },
];

/** Stacked areas, one per post format. The shape is illustrative, so it carries no figures. */
function ReachChart() {
  return (
    <div aria-hidden="true">
      <svg className="block h-32 w-full" viewBox="0 0 320 120" preserveAspectRatio="none">
        {[30, 60, 90].map((y) => (
          <path key={y} d={`M0 ${y}H320`} className="stroke-mist/12" vectorEffect="non-scaling-stroke" />
        ))}
        {[...formats].reverse().map((f) => (
          <path key={f.name} d={f.area} className={f.fill} />
        ))}
      </svg>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
        {formats.map((f) => (
          <span key={f.name} className="inline-flex items-center gap-2 text-[13px] leading-[1.2] text-mist/72">
            <span className={`size-2 rounded-full ${f.swatch}`} />
            {f.name}
          </span>
        ))}
      </div>
    </div>
  );
}

const signals = [
  { icon: Heart, width: "w-[88%]", strong: false },
  { icon: MessageCircle, width: "w-[46%]", strong: false },
  { icon: Bookmark, width: "w-[72%]", strong: true },
  { icon: Send, width: "w-[58%]", strong: true },
];

/** One bar per reaction, with saves and shares picked out. */
function SignalBars() {
  return (
    <div className="flex h-[160px] flex-col justify-between py-1" aria-hidden="true">
      {signals.map(({ icon: Icon, width, strong }) => (
        <span key={width} className={`flex items-center gap-4 ${strong ? "text-mist" : "text-mist/40"}`}>
          <Icon size={19} strokeWidth={1.5} className="flex-none" />
          <span className="flex-1">
            <span className={`block h-2.5 rounded-full ${width} ${strong ? "bg-mist" : "bg-mist/22"}`} />
          </span>
        </span>
      ))}
    </div>
  );
}

const requestCircle =
  "flex size-12 flex-none items-center justify-center overflow-hidden rounded-full border-2 border-mist not-first:-ml-3.5 max-tablet:size-11";

/** Sample inbox: people waiting in message requests, the count, and one of their messages. Decorative. */
function MessageRequests() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex">
          {[1, 2, 3, 4].map((n) => (
            <span key={n} className={`${requestCircle} bg-[#1a1e20]`}>
              <img
                className="size-full object-cover object-[center_20%]"
                src={`/images/team/avatar-${n}.webp`}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
              />
            </span>
          ))}
          <span className={`${requestCircle} bg-ink text-[14px] font-normal text-mist`}>+8</span>
        </div>
        <span className="flex items-center gap-2 text-[14px] leading-[1.2] font-normal whitespace-nowrap max-tablet:text-[13px]">
          <span className="rounded-full bg-ink px-2.5 py-1 text-mist tabular-nums">12</span>
          <span>
            pending<span className="max-[430px]:hidden"> requests</span>
          </span>
        </span>
      </div>
      <p className="w-fit origin-bottom-left animate-message-pop motion-reduce:animate-none rounded-2xl rounded-tl-sm bg-ink px-4 py-3 text-[15px] leading-[1.35] text-mist max-tablet:text-[14px]">
        Hi, loved your last reel. Can you share your pricing?
      </p>
    </div>
  );
}

/** Bento of what we track: the posts themselves, then reach, saves and shares, and enquiries. */
export function Impact({ eyebrow, heading, lede }: ImpactProps) {
  return (
    <section
      className={`${pageWidth} mt-35 max-desktop:mt-30 max-tablet:mt-24`}
      aria-labelledby="impact-heading"
      data-section={eyebrow}
    >
      <SectionHead id="impact-heading" eyebrow={eyebrow} heading={heading} lede={lede} />

      <div className="mt-12 grid grid-cols-2 gap-5 max-laptop:grid-cols-1 max-tablet:mt-8 max-tablet:gap-4">
        <PostWall />

        <div className="grid grid-cols-2 grid-rows-[auto_auto_1fr_auto] gap-x-5 max-tablet:grid-cols-1 max-tablet:grid-rows-none">
          <div className={smallTile} data-reveal style={delay(90)}>
            <ReachChart />
            <h3 className={`${tileTitle} mt-9 text-title max-desktop:mt-7`}>Growing reach</h3>
            <p className={`${tileCopy} text-mist/72`}>How many new people see your posts, format by format.</p>
          </div>

          <div className={`${smallTile} max-tablet:mt-4`} data-reveal style={delay(180)}>
            <SignalBars />
            <h3 className={`${tileTitle} mt-9 text-title max-desktop:mt-7`}>Saves &amp; shares</h3>
            <p className={`${tileCopy} text-mist/72`}>The posts people keep for later or send to a friend.</p>
          </div>

          <div className={`${textTile} col-span-full mt-5 flex flex-col justify-between gap-10 border-mist bg-mist text-ink max-desktop:gap-8 max-tablet:mt-4`} data-reveal style={delay(270)}>
            <MessageRequests />
            <div>
              <h3 className={tileTitle}>Enquiries from social</h3>
              <p className={`${tileCopy} max-w-[56ch] text-balance text-ink/68`}>
                Messages and calls that started with a post, so you can see which ideas bring in work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
