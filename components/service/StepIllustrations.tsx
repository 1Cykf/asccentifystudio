// 3D "skeleton UI" illustrations for the service step cards: tilted glass plates with
// placeholder bars, in the site's grey tones. Purely decorative (the card marks them aria-hidden).

export type IllustrationName = "brief" | "palette" | "publish";

/** A row of skeleton text: one bar per width (in % of the row). */
function Lines({ widths }: { widths: number[] }) {
  return (
    <span className="sk-lines">
      {widths.map((w, i) => (
        <span key={i} className="sk-line" style={{ width: `${w}%` }} />
      ))}
    </span>
  );
}

/** Step 1: a brief being filled in, with a chat bubble from the discovery call. */
function Brief() {
  return (
    <span className="sk-scene sk-scene--brief">
      <span className="sk-plate sk-brief">
        <span className="sk-brief__head">
          <span className="sk-avatar" />
          <Lines widths={[70, 45]} />
        </span>
        {[true, true, false].map((done, i) => (
          <span key={i} className="sk-brief__row">
            <span className="sk-check" data-done={done || undefined} />
            <span className="sk-line" style={{ width: `${[78, 62, 70][i]}%` }} />
          </span>
        ))}
      </span>
      <span className="sk-plate sk-bubble">
        <Lines widths={[100, 64]} />
      </span>
    </span>
  );
}

/** Step 2: brand colour swatches fanned out, with a type specimen chip. */
function Palette() {
  return (
    <span className="sk-scene sk-scene--palette">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`sk-plate sk-swatch sk-swatch--${i}`}>
          <span className="sk-swatch__fill" />
          <Lines widths={[80, 50]} />
        </span>
      ))}
      <span className="sk-plate sk-type">Aa</span>
    </span>
  );
}

/** Step 3: a post going out on a phone, with the content calendar behind it. */
function Publish() {
  return (
    <span className="sk-scene sk-scene--publish">
      <span className="sk-plate sk-calendar">
        <span className="sk-line" style={{ width: "40%" }} />
        <span className="sk-calendar__grid">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="sk-cell" data-on={[1, 4, 6, 9].includes(i) || undefined} />
          ))}
        </span>
      </span>
      <span className="sk-plate sk-phone">
        <span className="sk-phone__media" />
        <Lines widths={[86, 58]} />
        <span className="sk-phone__actions">
          <span className="sk-dot" />
          <span className="sk-dot" />
          <span className="sk-dot" />
        </span>
      </span>
      <span className="sk-plate sk-posted">
        <span className="sk-check" data-done />
        <span className="sk-line" style={{ width: "60%" }} />
      </span>
    </span>
  );
}

export function StepIllustration({ name }: { name: IllustrationName }) {
  if (name === "brief") return <Brief />;
  if (name === "palette") return <Palette />;
  return <Publish />;
}
