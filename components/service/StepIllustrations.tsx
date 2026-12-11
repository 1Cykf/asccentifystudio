// 3D "skeleton UI" illustrations for the service step cards: tilted solid plates with
// placeholder bars, in the site's grey tones. Purely decorative (the card marks them aria-hidden).

export type IllustrationName = "brief" | "palette" | "publish";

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

export function StepIllustration({ name, textTone }: { name: IllustrationName; textTone: string }) {
  if (name === "brief") return <Brief />;
  if (name === "palette") return <Palette textTone={textTone} />;
  return <Publish />;
}
