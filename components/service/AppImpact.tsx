import { CalendarCheck, ShoppingBag, Undo2, UserPlus } from "lucide-react";
import { ImpactBento, type ImpactProps } from "./ImpactBento";
import { Journey } from "./Journey";
import { ReturningPeople } from "./ReturningPeople";

const iconProps = { size: 17, strokeWidth: 1.5 };
const ACTIVITY = [
  { icon: <UserPlus {...iconProps} />, title: "New sign-up", note: "Finished in one go", tag: "Sign-up" },
  { icon: <CalendarCheck {...iconProps} />, title: "Booking made", note: "Friday, 6 pm", tag: "Booking" },
  { icon: <Undo2 {...iconProps} />, title: "Opened the app again", note: "Third time this week", tag: "Return" },
  { icon: <ShoppingBag {...iconProps} />, title: "Order placed", note: "Same as last time", tag: "Order" },
];

type Screen = "home" | "list" | "chart" | "detail";

/** Drawn app screens in three offset columns, until there are client apps to show here. */
const SCREEN_COLUMNS: { screens: { screen: Screen; light: boolean }[]; offset: string }[] = [
  { screens: [{ screen: "list", light: true }, { screen: "chart", light: false }, { screen: "home", light: true }], offset: "-translate-y-[14%]" },
  { screens: [{ screen: "detail", light: false }, { screen: "home", light: true }, { screen: "list", light: false }], offset: "-translate-y-[4%]" },
  { screens: [{ screen: "chart", light: true }, { screen: "detail", light: false }, { screen: "chart", light: true }], offset: "-translate-y-[20%]" },
];

const bar = "block h-[3%] flex-none rounded-full bg-(--ui)/30";
const block = "rounded-[8%] bg-(--ui)/18";

function ScreenContent({ screen }: { screen: Screen }) {
  switch (screen) {
    case "home":
      return (
        <>
          <span className={`${block} h-[30%] flex-none rounded-[6%] bg-(--ui)/60`} />
          <span className={`${bar} w-3/5`} />
          <span className="grid flex-1 grid-cols-2 gap-[6%]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={block} />
            ))}
          </span>
        </>
      );
    case "list":
      return (
        <>
          <span className={`${bar} w-1/2 bg-(--ui)/70`} />
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="flex flex-1 items-center gap-[7%]">
              <span className={`aspect-square h-[78%] rounded-full ${i === 1 ? "bg-(--ui)/70" : "bg-(--ui)/22"}`} />
              <span className="flex flex-1 flex-col gap-1.5">
                <span className="h-1.5 w-4/5 rounded-full bg-(--ui)/34" />
                <span className="h-1.5 w-1/2 rounded-full bg-(--ui)/18" />
              </span>
            </span>
          ))}
        </>
      );
    case "chart":
      return (
        <>
          <span className={`${bar} w-2/5 bg-(--ui)/70`} />
          <span className="flex h-[42%] flex-none items-end gap-[5%]">
            {["h-[38%]", "h-[56%]", "h-[48%]", "h-[74%]", "h-full"].map((h, i) => (
              <span key={h} className={`flex-1 rounded-md ${h} ${i === 4 ? "bg-(--ui)/70" : "bg-(--ui)/22"}`} />
            ))}
          </span>
          <span className={`${block} flex-1`} />
          <span className={`${block} h-[12%] flex-none rounded-full`} />
        </>
      );
    case "detail":
      return (
        <>
          <span className={`${block} h-[48%] flex-none rounded-[6%]`} />
          <span className={`${bar} w-4/5 bg-(--ui)/60`} />
          <span className={`${bar} w-3/5`} />
          <span className="flex-1" />
          <span className="h-[11%] flex-none rounded-full bg-(--ui)/70" />
        </>
      );
  }
}

// Each line repeats after half its width, so sliding it by that half loops without a seam.
const WAVES = [
  { path: "M0 80Q40 34 80 80T160 80T240 80T320 80T400 80T480 80T560 80T640 80", className: "stroke-mist/30 [animation-duration:16s]" },
  { path: "M0 80Q80 170 160 80T320 80T480 80T640 80", className: "stroke-mist/55 [animation-duration:12s]" },
  { path: "M0 80Q80 -50 160 80T320 80T480 80T640 80", className: "stroke-mist [animation-duration:8s]" },
];

/** Three graph lines moving at their own pace over a faint grid. They carry no figures. */
function SmoothWaves() {
  return (
    <div className="relative h-[160px] overflow-hidden" aria-hidden="true">
      {["top-0", "top-1/4", "top-1/2", "top-3/4", "bottom-0"].map((place) => (
        <span key={place} className={`absolute inset-x-0 h-px bg-mist/10 ${place}`} />
      ))}
      {WAVES.map(({ path, className }) => (
        <svg
          key={path}
          className={`absolute inset-y-0 left-0 h-full w-[200%] animate-wave fill-none motion-reduce:animate-none ${className}`}
          viewBox="0 0 640 160"
          preserveAspectRatio="none"
        >
          <path d={path} strokeWidth={2} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}

/** What we track for App Development: how the app runs, whether people return, and the customers it brings. */
export function AppImpact(props: ImpactProps) {
  return (
    <ImpactBento
      {...props}
      wallLabel="Sample app screens"
      wallClassName="absolute -inset-x-[8%] -top-[4%] grid rotate-[-6deg] grid-cols-3 gap-5 blur-[4px] max-tablet:gap-3 max-tablet:blur-[2.5px]"
      wall={SCREEN_COLUMNS.map(({ screens, offset }) => (
        <div key={offset} className={`flex flex-col gap-5 max-tablet:gap-3 ${offset}`}>
          {screens.map(({ screen, light }, i) => (
            <span
              key={i}
              className={`flex aspect-9/17 w-full flex-col gap-[4%] rounded-[12%/6.4%] p-[9%] ${light ? "bg-mist [--ui:var(--color-ink)]" : "border border-mist/22 bg-[#1a1e20] [--ui:var(--color-mist)]"}`}
            >
              <ScreenContent screen={screen} />
            </span>
          ))}
        </div>
      ))}
      activity={ACTIVITY}
      small={[
        { drawing: <SmoothWaves />, title: "Runs smoothly", text: "How fast screens open, and whether anything ever crashes." },
        { drawing: <ReturningPeople />, title: "Repeat visits", text: "How many people come back after a day, a week and a month." },
      ]}
      wide={{
        drawing: <Journey steps={["Install", "Sign up", "Book"]} done="Done" message="You're booked for Friday at 6 pm. See you then!" />,
        title: "Customers from your app",
        text: "Sign-ups, bookings and orders, with the steps people took first, so you can see what brings in work.",
      }}
    />
  );
}
