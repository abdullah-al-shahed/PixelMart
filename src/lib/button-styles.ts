const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

const md = "h-11 px-6 hover:-translate-y-0.5 active:translate-y-0";
const sm = "h-8 px-3";

const primary =
  "bg-primary text-primary-foreground shadow-sm hover:shadow-md hover:opacity-95";
const outline =
  "border border-input bg-background hover:bg-accent hover:text-accent-foreground";
const ghost = "hover:bg-accent hover:text-accent-foreground";

export const linkPrimary = `${base} ${md} ${primary}`;
export const linkOutline = `${base} ${md} ${outline}`;

export const linkPrimarySm = `${base} ${sm} ${primary}`;
export const linkOutlineSm = `${base} ${sm} ${outline}`;
export const linkGhostSm = `${base} ${sm} ${ghost}`;