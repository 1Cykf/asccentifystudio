// Class lists shared by several components.

/** Page gutters: 48px, 40px on tablet, 24px on mobile. */
export const pageWidth = "mx-auto w-full max-w-[2560px] px-12 max-desktop:px-10 max-tablet:px-6";

const eyebrowBase = "font-mono leading-[1.2] font-normal tracking-[0.18em] uppercase";
/** Small monospaced section label: "ABOUT US", "WHAT WE DO", ... */
export const eyebrow = `${eyebrowBase} text-[15px] max-tablet:text-[13px]`;
/** The smaller label used on /contact. */
export const eyebrowSmall = `${eyebrowBase} text-[13px]`;

/** Section heading on the service and legal pages. */
export const sectionHeading = "font-headline text-[clamp(36px,4.2vw,63px)] leading-[1.08] font-extralight tracking-[-0.02em]";
/** Section heading on /contact. */
export const contactHeading = "font-headline text-[clamp(32px,3.8vw,54px)] leading-[1.08] font-extralight";

const buttonBase =
  "inline-flex items-center justify-center gap-3 rounded-lg font-normal tracking-[0.1em] whitespace-nowrap uppercase " +
  "transition-[background-color,transform] duration-300 ease-out active:[transform:scale(0.98)]";
const buttonSizes = {
  default: "h-12 px-6 text-[14.94px] max-tablet:h-10 max-tablet:px-5 max-tablet:text-[13.5px]",
  hero: "h-12 px-6 text-[14.94px] max-tablet:h-9.75 max-tablet:px-5 max-tablet:text-[13.5px]",
  nav: "h-11 pr-5 pl-3 text-[14.94px]",
  card: "h-12 px-6 text-[14.94px] max-tablet:h-8.5 max-tablet:px-4.25 max-tablet:text-[13.5px]",
};
const buttonTones = {
  mist: "bg-mist text-ink",
  dark: "bg-ink text-paper",
  white: "bg-paper text-ink",
  nav: "bg-mist text-ink over-light:bg-ink-soft over-light:text-paper",
};
/** Button look for a link. Put <RollText> inside for the label that rolls on hover. */
export function button(size: keyof typeof buttonSizes = "default", tone: keyof typeof buttonTones = "mist") {
  return `${buttonBase} ${buttonSizes[size]} ${buttonTones[tone]}`;
}
