import { CalendarCheck, ShoppingBag, Undo2, UserPlus } from "lucide-react";
import { ImpactBento, type ImpactProps } from "./ImpactBento";
import { Journey } from "./Journey";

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

// Back to front. Each path is two identical waves wide, so sliding it by half its width loops without a seam.
const WAVES = [
  { path: "M0 62Q80 10 160 62T320 62T480 62T640 62V160H0Z", className: "fill-[#3c4143] [animation-duration:15s]" },
  { path: "M0 92Q80 134 160 92T320 92T480 92T640 92V160H0Z", className: "fill-[#7d8486] [animation-duration:11s]" },
  { path: "M0 122Q80 90 160 122T320 122T480 122T640 122V160H0Z", className: "fill-mist [animation-duration:8s]" },
];

/** Three slow waves in the site's greys. */
function SmoothWaves() {
  return (
    <div className="relative h-[160px] overflow-hidden rounded-xl" aria-hidden="true">
      {WAVES.map(({ path, className }) => (
        <svg
          key={path}
          className={`absolute inset-y-0 left-0 h-full w-[200%] animate-wave motion-reduce:animate-none ${className}`}
          viewBox="0 0 640 160"
          preserveAspectRatio="none"
        >
          <path d={path} />
        </svg>
      ))}
    </div>
  );
}

/** Four weeks of someone using the app, filling up as it becomes a habit. */
const DAYS_USED = new Set([0, 4, 7, 9, 12, 14, 15, 17, 19, 21, 22, 23, 25, 26, 27]);

function ReturnCalendar() {
  return (
    <div className="grid h-[160px] grid-cols-7 grid-rows-4 gap-2" aria-hidden="true">
      {Array.from({ length: 28 }, (_, day) => (
        <span key={day} className={`rounded-lg max-desktop:rounded-[5px] ${DAYS_USED.has(day) ? "bg-mist" : "bg-mist/12"}`} />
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
        { drawing: <ReturnCalendar />, title: "Repeat visits", text: "How many people come back after a day, a week and a month." },
      ]}
      wide={{
        drawing: <Journey steps={["Install", "Sign up", "Book"]} done="Done" message="You're booked for Friday at 6 pm. See you then!" />,
        title: "Customers from your app",
        text: "Sign-ups, bookings and orders, with the steps people took first, so you can see what brings in work.",
      }}
    />
  );
}
