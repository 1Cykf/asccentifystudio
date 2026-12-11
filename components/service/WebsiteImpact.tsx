import { ArrowRight, CalendarCheck, Check, Search, Send, Undo2, Zap } from "lucide-react";
import { Fragment } from "react";
import { ImpactBento, type ImpactProps } from "./ImpactBento";

const iconProps = { size: 17, strokeWidth: 1.5 };
const ACTIVITY = [
  { icon: <Send {...iconProps} />, title: "New enquiry", note: "Contact form", tag: "Enquiry" },
  { icon: <Search {...iconProps} />, title: "Found you on Google", note: "Services page", tag: "Visit" },
  { icon: <CalendarCheck {...iconProps} />, title: "Call booked", note: "Contact page", tag: "Call" },
  { icon: <Undo2 {...iconProps} />, title: "Came back for another look", note: "Case study", tag: "Return" },
];

/** Websites we designed, in two offset columns (files in public/images/sites/). */
const SITE_COLUMNS = [
  { sites: ["outsmartt", "thumbpin", "thumbplay", "outsmartt"], offset: "-translate-y-[4%]" },
  { sites: ["thumbpin", "thumbplay", "outsmartt", "thumbpin"], offset: "-translate-y-[13%]" },
];

const TICKS = 33;
const TICKS_LIT = 28;

/** Speed dial, nearly full. It carries no figure, as every site scores differently. */
function SpeedDial() {
  return (
    <div className="flex h-[160px] items-center justify-center" aria-hidden="true">
      <div className="relative aspect-240/140 w-full max-w-[274px]">
        <svg className="block size-full" viewBox="0 0 240 140">
          {Array.from({ length: TICKS }, (_, i) => (
            <path
              key={i}
              d="M120 18V38"
              transform={`rotate(${-100 + (200 / (TICKS - 1)) * i} 120 118)`}
              className={i < TICKS_LIT ? "stroke-mist" : "stroke-mist/22"}
              strokeWidth={3}
              strokeLinecap="round"
            />
          ))}
        </svg>
        <span className="absolute bottom-[26%] left-1/2 flex size-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-mist text-ink">
          <Zap size={22} strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}

/** A search with your page as the first result. */
function SearchResults() {
  return (
    <div className="flex h-[160px] flex-col gap-3" aria-hidden="true">
      <span className="flex h-10 flex-none items-center gap-3 rounded-full border border-mist/22 px-4 text-mist/72">
        <Search size={16} strokeWidth={1.5} className="flex-none" />
        <span className="h-2 w-1/2 rounded-full bg-mist/22" />
      </span>
      <span className="flex flex-1 flex-col justify-center gap-2 rounded-xl bg-mist px-4">
        <span className="h-2.5 w-3/5 rounded-full bg-ink" />
        <span className="h-2 w-[86%] rounded-full bg-ink/28" />
      </span>
      <span className="flex h-11 flex-none flex-col justify-center gap-2 px-4">
        <span className="h-2 w-1/2 rounded-full bg-mist/30" />
        <span className="h-2 w-3/4 rounded-full bg-mist/14" />
      </span>
    </div>
  );
}

// The first pages drop out when the tile is too narrow for the whole row.
const JOURNEY = [
  { page: "Home", hide: "@max-[445px]:hidden" },
  { page: "Services", hide: "@max-[315px]:hidden" },
  { page: "Contact", hide: "" },
];
const journeyStep = "flex h-10 items-center rounded-full border px-4 max-tablet:h-9 max-tablet:px-3.5";

/** Sample visit to a client's site: the pages their customer opened, then the message they sent. Decorative. */
function VisitorJourney() {
  return (
    <div className="@container flex flex-col gap-4" aria-hidden="true">
      <div className="flex items-center gap-2 text-[14px] leading-none font-normal whitespace-nowrap max-tablet:gap-1.5 max-tablet:text-[13px]">
        {JOURNEY.map(({ page, hide }) => (
          <Fragment key={page}>
            <span className={`${journeyStep} border-ink/24 ${hide}`}>{page}</span>
            <ArrowRight size={15} strokeWidth={1.5} className={`flex-none text-ink/50 ${hide}`} />
          </Fragment>
        ))}
        <span className={`${journeyStep} gap-2 border-ink bg-ink text-mist`}>
          <Check size={15} strokeWidth={1.75} className="flex-none" />
          Sent
        </span>
      </div>
      <p className="w-fit origin-bottom-left animate-message-pop motion-reduce:animate-none rounded-2xl rounded-tl-sm bg-ink px-4 py-3 text-[15px] leading-[1.35] text-mist max-tablet:text-[14px]">
        Hi, I found you on Google. Can I book a call this week?
      </p>
    </div>
  );
}

/** What we track for Website Development: the sites themselves, then speed, search and enquiries. */
export function WebsiteImpact(props: ImpactProps) {
  return (
    <ImpactBento
      {...props}
      wallLabel="Websites we designed for OutSmartt, Thumbpin and Thumbplay"
      wallClassName="absolute -inset-x-[22%] -top-[4%] grid rotate-[-6deg] grid-cols-2 gap-4 blur-[5px] max-tablet:gap-2.5 max-tablet:blur-[3.5px]"
      wall={SITE_COLUMNS.map(({ sites, offset }) => (
        <div key={offset} className={`flex flex-col gap-4 max-tablet:gap-2.5 ${offset}`}>
          {sites.map((site, i) => (
            <img
              key={i}
              className="w-full rounded-xl max-tablet:rounded-lg"
              src={`/images/sites/${site}.webp`}
              alt=""
              width={760}
              height={430}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      ))}
      activity={ACTIVITY}
      small={[
        { drawing: <SpeedDial />, title: "Quick to load", text: "How fast each page opens, on phones as well as laptops." },
        { drawing: <SearchResults />, title: "Found on search", text: "Which searches bring people to you, and the page they land on." },
      ]}
      wide={{
        drawing: <VisitorJourney />,
        title: "Enquiries from your site",
        text: "Forms sent and calls booked, with the pages people read first, so you can see what brings in work.",
      }}
    />
  );
}
