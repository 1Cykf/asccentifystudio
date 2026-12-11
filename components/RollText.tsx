const line =
  "block transition-[translate] duration-450 ease-out motion-reduce:transition-none [:is(a,button):hover_&]:-translate-y-full";

/** A label that rolls up to an identical copy on hover of the link or button around it. */
export function RollText({ children }: { children: string }) {
  return (
    <span className="relative inline-flex h-[1.2em] flex-col overflow-hidden leading-[1.2]">
      <span className={line}>{children}</span>
      <span className={line} aria-hidden="true">{children}</span>
    </span>
  );
}
