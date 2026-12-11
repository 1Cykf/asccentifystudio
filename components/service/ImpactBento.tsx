import { pageWidth } from "../ui";
import { ActivityStack, type Activity } from "./ActivityStack";
import { SectionHead } from "./SectionHead";

export type ImpactProps = { eyebrow: string; heading: string; lede: string };

type Tile = { drawing: React.ReactNode; title: string; text: string };

type ImpactBentoProps = ImpactProps & {
  /** Blurred work that fills the large tile, and what it shows. */
  wall: React.ReactNode;
  wallLabel: string;
  wallClassName: string;
  /** Sample notifications that cycle over the wall. */
  activity: readonly Activity[];
  /** The two small tiles. */
  small: readonly [Tile, Tile];
  /** The light tile underneath them. */
  wide: Tile;
};

const tile = "rounded-2xl max-tablet:rounded-[14px]";
const textTile = `${tile} border p-7 max-desktop:p-6 max-tablet:p-5`;
// The two small tiles share rows (drawing, title, text), so both titles and texts start level.
const smallTile = `${textTile} row-span-3 grid grid-cols-1 grid-rows-subgrid border-mist/14 bg-card`;
const tileTitle =
  "font-headline text-[26px] leading-[1.2] font-light tracking-[-0.01em] max-desktop:text-[22px] max-tablet:text-[21px]";
const tileCopy = "mt-3 text-[15.5px] leading-[1.6] font-light max-desktop:text-[14.5px]";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/** "What we measure" bento on the service pages: the work itself, two signals and the enquiries. */
export function ImpactBento({ eyebrow, heading, lede, wall, wallLabel, wallClassName, activity, small, wide }: ImpactBentoProps) {
  return (
    <section
      className={`${pageWidth} mt-35 max-desktop:mt-30 max-tablet:mt-24`}
      aria-labelledby="impact-heading"
      data-section={eyebrow}
    >
      <SectionHead id="impact-heading" eyebrow={eyebrow} heading={heading} lede={lede} />

      <div className="mt-12 grid grid-cols-2 gap-5 max-laptop:grid-cols-1 max-tablet:mt-8 max-tablet:gap-4">
        <div
          className={`${tile} relative min-h-150 overflow-hidden bg-card max-laptop:min-h-130 max-tablet:min-h-110`}
          data-reveal
        >
          <div className={wallClassName} role="img" aria-label={wallLabel}>
            {wall}
          </div>
          <div className="absolute inset-0 bg-ink/40" />
          {/* pt-6 balances the two card edges that show above the front card. */}
          <div className="absolute inset-0 flex items-center px-7 pt-6 max-desktop:px-6 max-tablet:px-4">
            <div className="mx-auto w-full max-w-120">
              <ActivityStack events={activity} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 grid-rows-[auto_auto_1fr_auto] gap-x-5 max-tablet:grid-cols-1 max-tablet:grid-rows-none">
          {small.map((t, i) => (
            <div key={t.title} className={i === 0 ? smallTile : `${smallTile} max-tablet:mt-4`} data-reveal style={delay(90 * (i + 1))}>
              {t.drawing}
              <h3 className={`${tileTitle} mt-9 text-title max-desktop:mt-7`}>{t.title}</h3>
              <p className={`${tileCopy} text-mist/72`}>{t.text}</p>
            </div>
          ))}

          <div className={`${textTile} col-span-full mt-5 flex flex-col justify-between gap-10 border-mist bg-mist text-ink max-desktop:gap-8 max-tablet:mt-4`} data-reveal style={delay(270)}>
            {wide.drawing}
            <div>
              <h3 className={tileTitle}>{wide.title}</h3>
              <p className={`${tileCopy} max-w-[56ch] text-balance text-ink/68`}>{wide.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
