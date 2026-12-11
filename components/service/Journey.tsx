import { ArrowRight, Check } from "lucide-react";
import { Fragment } from "react";

// The first steps drop out when the tile is too narrow for the whole row.
const HIDE = ["@max-[445px]:hidden", "@max-[315px]:hidden", ""];
const step = "flex h-10 items-center rounded-full border px-4 max-tablet:h-9 max-tablet:px-3.5";

type JourneyProps = {
  steps: readonly [string, string, string];
  done: string;
  message: string;
};

/** The steps a client's customer took, how it ended, and the message that followed. Sample content, decorative. */
export function Journey({ steps, done, message }: JourneyProps) {
  return (
    <div className="@container flex flex-col gap-4" aria-hidden="true">
      <div className="flex items-center gap-2 text-[14px] leading-none font-normal whitespace-nowrap max-tablet:gap-1.5 max-tablet:text-[13px]">
        {steps.map((name, i) => (
          <Fragment key={name}>
            <span className={`${step} border-ink/24 ${HIDE[i]}`}>{name}</span>
            <ArrowRight size={15} strokeWidth={1.5} className={`flex-none text-ink/50 ${HIDE[i]}`} />
          </Fragment>
        ))}
        <span className={`${step} gap-2 border-ink bg-ink text-mist`}>
          <Check size={15} strokeWidth={1.75} className="flex-none" />
          {done}
        </span>
      </div>
      <p className="w-fit origin-bottom-left animate-message-pop motion-reduce:animate-none rounded-2xl rounded-tl-sm bg-ink px-4 py-3 text-[15px] leading-[1.35] text-mist max-tablet:text-[14px]">
        {message}
      </p>
    </div>
  );
}
