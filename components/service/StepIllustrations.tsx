// 3D "skeleton UI" illustrations for the service step cards: tilted solid plates with
// placeholder bars, in the site's grey tones. Purely decorative (the card marks them aria-hidden).

import { SiAndroid, SiApple, SiNextdotjs, SiReact, SiWebflow } from "react-icons/si";

export type IllustrationName = "brief" | "palette" | "publish" | "stack" | "assets" | "review" | "platforms" | "requirements" | "app-review";

// Sizes are in cqw, so a scene scales with its card. --sk and --plate are set by the card.
const scene = "absolute inset-0 block transform-3d";
/** Solid, so overlapping plates hide what's behind them. */
const plateBase = "absolute flex border border-(--sk)/20 bg-(--plate)";
const plate = `${plateBase} flex-col`;
const line = "block h-[2.2cqw] rounded-full bg-(--sk)/22";
const check = (done: boolean) =>
  `size-[4.4cqw] flex-none rounded-[1.2cqw] border ${done ? "border-(--sk) bg-(--sk)" : "border-(--sk)/45"}`;
const swatches = [
  { position: "left-[10%] [transform:translateZ(0)_rotateZ(-10deg)]", fill: "bg-(--sk)/80" },
  { position: "left-[27%] [transform:translateZ(18px)_rotateZ(-3deg)]", fill: "bg-(--sk)/55" },
  { position: "left-[44%] [transform:translateZ(36px)_rotateZ(4deg)]", fill: "bg-(--sk)/32" },
  { position: "left-[61%] [transform:translateZ(54px)_rotateZ(11deg)]", fill: "bg-(--sk)/14" },
];

/** A row of skeleton text: one bar per width (in % of the row). */
function Lines({ widths }: { widths: number[] }) {
  return (
    <span className="flex w-full flex-col gap-[2cqw]">
      {widths.map((w, i) => (
        <span key={i} className={line} style={{ width: `${w}%` }} />
      ))}
    </span>
  );
}

/** Step 1: a brief being filled in, with a chat bubble from the discovery call. */
function Brief() {
  return (
    <span className={`${scene} [transform:rotateX(22deg)_rotateY(-20deg)_rotateZ(3deg)]`}>
      <span className={`${plate} top-[12%] left-[14%] w-[58%] gap-[3.4cqw] rounded-[3.6cqw] p-[4cqw]`}>
        <span className="mb-[1cqw] flex items-center gap-[3cqw]">
          <span className="size-[8cqw] flex-none rounded-full bg-(--sk)/22" />
          <Lines widths={[70, 45]} />
        </span>
        {[true, true, false].map((done, i) => (
          <span key={i} className="flex items-center gap-[3cqw]">
            <span className={check(done)} />
            <span className={line} style={{ width: `${[78, 62, 70][i]}%` }} />
          </span>
        ))}
      </span>
      <span className={`${plate} top-[6%] right-[9%] w-[30%] translate-z-[60px] gap-[2.6cqw] rounded-[3.6cqw_3.6cqw_3.6cqw_0.8cqw] p-[3.4cqw]`}>
        <Lines widths={[100, 64]} />
      </span>
    </span>
  );
}

/** Step 2: brand colour swatches fanned out, with a type specimen chip. */
function Palette({ textTone }: { textTone: string }) {
  return (
    <span className={`${scene} [transform:rotateX(24deg)_rotateY(14deg)]`}>
      {swatches.map(({ position, fill }) => (
        <span key={fill} className={`${plate} top-[14%] h-[74%] w-[26%] gap-[2.4cqw] rounded-[3.6cqw] p-[2.6cqw] ${position}`}>
          <span className={`flex-1 rounded-[2.2cqw] ${fill}`} />
          <Lines widths={[80, 50]} />
        </span>
      ))}
      <span className={`${plate} right-[4%] bottom-[4%] translate-z-[80px] rounded-[3.6cqw] px-[3.4cqw] py-[2cqw] font-headline text-[7cqw] leading-none font-extralight ${textTone}`}>Aa</span>
    </span>
  );
}

/** Step 3: a post going out on a phone, with the content calendar behind it. */
function Publish() {
  return (
    <span className={`${scene} [transform:rotateX(20deg)_rotateY(-18deg)_rotateZ(2deg)]`}>
      <span className={`${plate} top-[18%] left-[8%] w-[52%] gap-[3cqw] rounded-[3.6cqw] p-[4cqw]`}>
        <span className={line} style={{ width: "40%" }} />
        <span className="grid grid-cols-4 gap-[1.6cqw]">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`aspect-square rounded-[1cqw] ${[1, 4, 6, 9].includes(i) ? "bg-(--sk)/50" : "bg-(--sk)/10"}`} />
          ))}
        </span>
      </span>
      <span className={`${plate} top-[2%] left-1/2 h-[92%] w-[33%] translate-z-[50px] gap-[2.4cqw] rounded-[5cqw] p-[2.8cqw]`}>
        <span className="flex-1 rounded-[2.6cqw] bg-(--sk)/22" />
        <Lines widths={[86, 58]} />
        <span className="flex gap-[1.6cqw]">
          <span className="size-[3cqw] rounded-full bg-(--sk)/22" />
          <span className="size-[3cqw] rounded-full bg-(--sk)/22" />
          <span className="size-[3cqw] rounded-full bg-(--sk)/22" />
        </span>
      </span>
      <span className={`${plateBase} right-[4%] bottom-[10%] w-[28%] translate-z-[90px] flex-row items-center gap-[2cqw] rounded-full px-[3cqw] py-[2.4cqw]`}>
        <span className={check(true)} />
        <span className={line} style={{ width: "60%" }} />
      </span>
    </span>
  );
}

// Left card, right card, then the picked one in front.
const stackPlaces = ["top-[22%] left-0", "top-[22%] right-0", "top-[8%] left-[33%] translate-z-[30px]"];
const webStack = [SiReact, SiWebflow, SiNextdotjs];
/** The React logo stands for React Native. */
const appStack = [SiAndroid, SiApple, SiReact];

/** Website and app step 1: technologies side by side, with one picked. */
function Stack({ logos, textTone }: { logos: typeof webStack; textTone: string }) {
  return (
    <span className={`${scene} [transform:rotateX(20deg)_rotateY(-16deg)_rotateZ(2deg)]`}>
      {logos.map((Logo, i) => {
        const picked = i === 2;
        return (
          <span key={stackPlaces[i]} className={`${plate} h-[40cqw] w-[34%] justify-between rounded-[3.6cqw] p-[4cqw] ${stackPlaces[i]}`}>
            <span className="flex items-start justify-between">
              <Logo className={`size-[12cqw] ${textTone} ${picked ? "" : "opacity-45"}`} />
              {picked && <span className={check(true)} />}
            </span>
            <Lines widths={[84, 56]} />
          </span>
        );
      })}
    </span>
  );
}

/** Website and app step 2: an image, a page of copy (or a requirements checklist) and a logo going into a folder. */
function Assets({ textTone, checklist = false }: { textTone: string; checklist?: boolean }) {
  return (
    <span className={`${scene} [transform:rotateX(16deg)_rotateY(14deg)]`}>
      <span className={`${plate} top-[22%] left-[14%] h-[44cqw] w-[72%] rounded-[3.6cqw]`} />
      <span className={`${plate} top-[8%] left-[19%] h-[38cqw] w-[28%] rounded-[2.6cqw] p-[2.4cqw] [transform:translateZ(14px)_rotateZ(-7deg)]`}>
        <span className="relative h-[20cqw] overflow-hidden rounded-[1.6cqw] bg-(--sk)/22">
          <span className="absolute top-[3cqw] right-[3cqw] size-[4cqw] rounded-full bg-(--sk)/50" />
          <span className="absolute inset-x-0 bottom-0 h-[11cqw] bg-(--sk)/40 [clip-path:polygon(0_100%,0_70%,32%_12%,56%_62%,72%_38%,100%_82%,100%_100%)]" />
        </span>
      </span>
      <span className={`${plate} top-[2%] left-[40%] h-[38cqw] w-[27%] gap-[2.4cqw] rounded-[2.6cqw] p-[3cqw] [transform:translateZ(26px)_rotateZ(2deg)]`}>
        {checklist ? (
          [true, true, true, false].map((done, i) => (
            <span key={i} className="flex items-center gap-[2cqw]">
              <span className={check(done)} />
              <span className={line} style={{ width: `${[62, 50, 58, 44][i]}%` }} />
            </span>
          ))
        ) : (
          <>
            <span className={`font-headline text-[6.4cqw] leading-none font-extralight ${textTone}`}>Aa</span>
            <Lines widths={[100, 88, 94, 60]} />
          </>
        )}
      </span>
      <span className={`${plate} top-[16%] right-[16%] size-[20cqw] items-center justify-center rounded-[2.6cqw] [transform:translateZ(36px)_rotateZ(9deg)]`}>
        <span className="size-[9cqw] rounded-[50%_50%_50%_12%] bg-(--sk)/70" />
      </span>
      <span className={`${plate} bottom-[2%] left-[11%] h-[26cqw] w-[78%] translate-z-[56px] justify-end rounded-[3.6cqw] p-[4cqw]`}>
        <Lines widths={[34, 20]} />
      </span>
    </span>
  );
}

/** A comment on the work and an approval under it. */
function Feedback() {
  return (
    <>
        <span className={`${plate} top-[18%] right-[3%] w-[36%] translate-z-[60px] rounded-[3.6cqw_3.6cqw_3.6cqw_0.8cqw] p-[3cqw]`}>
          <span className="flex items-center gap-[2.4cqw]">
            <span className="size-[6cqw] flex-none rounded-full bg-(--sk)/50" />
            <Lines widths={[100, 62]} />
          </span>
        </span>
        <span className={`${plateBase} right-[8%] bottom-[6%] w-[28%] translate-z-[90px] flex-row items-center gap-[2cqw] rounded-full px-[3cqw] py-[2.4cqw]`}>
          <span className={check(true)} />
          <span className={line} style={{ width: "60%" }} />
        </span>
    </>
  );
}

/** Website step 3: the site half built in a browser, with a comment on it and an approval. */
function Review() {
  return (
    <span className={`${scene} [transform:rotateX(20deg)_rotateY(-18deg)_rotateZ(2deg)]`}>
      <span className={`${plate} top-[6%] left-[6%] h-[50cqw] w-[74%] overflow-hidden rounded-[3.6cqw]`}>
        <span className="flex items-center gap-[1.6cqw] border-b border-(--sk)/20 px-[3.4cqw] py-[2.6cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-[2cqw] rounded-full bg-(--sk)/30" />
          ))}
          <span className="ml-[2cqw] h-[2.6cqw] w-[44%] rounded-full bg-(--sk)/12" />
        </span>
        <span className="flex flex-1 flex-col gap-[3cqw] p-[3.4cqw]">
          <span className="flex flex-1 items-center rounded-[2cqw] bg-(--sk)/22 px-[4cqw]">
            <Lines widths={[46, 30]} />
          </span>
          <span className="grid h-[13cqw] grid-cols-3 gap-[2.4cqw]">
            <span className="rounded-[1.6cqw] bg-(--sk)/22" />
            <span className="rounded-[1.6cqw] border border-dashed border-(--sk)/40" />
            <span className="rounded-[1.6cqw] border border-dashed border-(--sk)/40" />
          </span>
        </span>
      </span>
      <Feedback />
    </span>
  );
}

/** App step 3: a finished screen, and the next one half built on the phone in front. */
function AppReview() {
  return (
    <span className={`${scene} [transform:rotateX(20deg)_rotateY(-18deg)_rotateZ(2deg)]`}>
      <span className={`${plate} top-[10%] left-[10%] h-[48cqw] w-[28%] gap-[2.4cqw] rounded-[5cqw] p-[2.8cqw]`}>
        <span className="flex-1 rounded-[2.6cqw] bg-(--sk)/22" />
        <Lines widths={[86, 58]} />
        <span className="h-[5cqw] rounded-[1.6cqw] bg-(--sk)/50" />
      </span>
      <span className={`${plate} top-[2%] left-[34%] h-[54cqw] w-[32%] translate-z-[36px] gap-[2.4cqw] rounded-[5cqw] p-[2.8cqw]`}>
        <span className="mx-auto h-[1.8cqw] w-[34%] flex-none rounded-full bg-(--sk)/30" />
        <span className="h-[17cqw] flex-none rounded-[2.6cqw] bg-(--sk)/22" />
        <Lines widths={[80, 54]} />
        <span className="grid flex-1 grid-cols-2 gap-[2cqw]">
          <span className="rounded-[1.6cqw] bg-(--sk)/22" />
          <span className="rounded-[1.6cqw] border border-dashed border-(--sk)/40" />
        </span>
      </span>
      <Feedback />
    </span>
  );
}

export function StepIllustration({ name, textTone }: { name: IllustrationName; textTone: string }) {
  switch (name) {
    case "brief":
      return <Brief />;
    case "palette":
      return <Palette textTone={textTone} />;
    case "publish":
      return <Publish />;
    case "stack":
      return <Stack logos={webStack} textTone={textTone} />;
    case "platforms":
      return <Stack logos={appStack} textTone={textTone} />;
    case "assets":
      return <Assets textTone={textTone} />;
    case "requirements":
      return <Assets textTone={textTone} checklist />;
    case "review":
      return <Review />;
    case "app-review":
      return <AppReview />;
  }
}
