/** Shared Pre-Screen form classes (tokens only), for the hero link field and the full sign-up. */
export const FORM = {
  field:
    "w-full rounded-full border border-sr-card-edge bg-sr-card px-5 py-3 text-base text-sr-ink placeholder:text-sr-dim focus:border-sr-ink focus:outline-none transition-colors duration-[var(--duration-fast)] ease-entrance",
  /** Tighter field for the full sign-up form. */
  fieldCompact:
    "w-full rounded-full border border-sr-card-edge bg-sr-void/60 px-4 py-2.5 text-sm text-sr-ink placeholder:text-sr-dim focus:border-sr-ink focus:outline-none transition-colors duration-[var(--duration-fast)] ease-entrance",
  /** Multi-line answer in the full sign-up form. */
  areaCompact:
    "w-full resize-none rounded-2xl border border-sr-card-edge bg-sr-void/60 px-4 py-2.5 text-sm text-sr-ink placeholder:text-sr-dim focus:border-sr-ink focus:outline-none transition-colors duration-[var(--duration-fast)] ease-entrance",
  button: "pill pill-inverse pill-lg justify-center",
  label: "text-sm font-medium text-sr-dim",
  fine: "text-sm text-sr-dim",
  error: "text-sm text-sr-hot",
  chip: "cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors duration-[var(--duration-fast)] ease-entrance has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sr-ink",
  chipCompact:
    "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors duration-[var(--duration-fast)] ease-entrance has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sr-ink",
  chipOn: "border-sr-ink bg-sr-ink text-sr-void",
  chipOff: "border-sr-card-edge text-sr-ink hover:border-sr-dim",
  check: "accent-sr-ink",
} as const;
