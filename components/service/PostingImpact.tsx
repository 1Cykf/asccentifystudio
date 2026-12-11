import { Bookmark, Heart, MessageCircle, Send, UserPlus } from "lucide-react";
import { ImpactBento, type ImpactProps } from "./ImpactBento";

const iconProps = { size: 17, strokeWidth: 1.5 };
const ACTIVITY = [
  { icon: <Bookmark {...iconProps} />, title: "Saved your post", note: "Carousel", tag: "Save" },
  { icon: <UserPlus {...iconProps} />, title: "New follower", note: "Found you through a reel", tag: "Follow" },
  { icon: <Send {...iconProps} />, title: "Shared with a friend", note: "Story", tag: "Share" },
  { icon: <MessageCircle {...iconProps} />, title: "“Can you do this for us?”", note: "Direct message", tag: "Enquiry" },
];

/** Posts we designed for Backend Engineer, in three offset columns. */
const POST_COLUMNS = [
  { posts: [1, 4, 7, 10], offset: "-translate-y-[7%]" },
  { posts: [2, 3, 8, 11], offset: "translate-y-[2%]" },
  { posts: [5, 6, 9, 12], offset: "-translate-y-[11%]" },
];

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

/** What we track for Creative Posting: the posts themselves, then reach, saves and shares, and enquiries. */
export function PostingImpact(props: ImpactProps) {
  return (
    <ImpactBento
      {...props}
      wallLabel="Instagram posts we designed for Backend Engineer"
      wallClassName="absolute -inset-x-[8%] -top-[6%] grid rotate-[-6deg] grid-cols-3 gap-4 blur-[6px] max-tablet:gap-2.5 max-tablet:blur-[4px]"
      wall={POST_COLUMNS.map(({ posts, offset }) => (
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
      activity={ACTIVITY}
      small={[
        { drawing: <ReachChart />, title: "Growing reach", text: "How many new people see your posts, format by format." },
        { drawing: <SignalBars />, title: "Saves & shares", text: "The posts people keep for later or send to a friend." },
      ]}
      wide={{
        drawing: <MessageRequests />,
        title: "Enquiries from social",
        text: "Messages and calls that started with a post, so you can see which ideas bring in work.",
      }}
    />
  );
}
