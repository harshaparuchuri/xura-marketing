/**
 * Pre-Screen wordmark (owner 2026-12-21: type only, no icon). Reads
 * "Xura prescreen": "Xura" in medium weight, then "prescreen" in black
 * lowercase on a scrub bar, coral under "pre" (watched) ending in a small
 * playhead knob, a faint track under "screen" (still to come). Screen readers
 * get "Xura Pre-Screen".
 *
 * Colour comes from tokens only: text is `currentColor`, the played part and
 * knob `bg-sr-hot`, the track `currentColor` at low opacity. Size it with
 * `text-*` on `className`; everything is in `em`, so it scales as one piece.
 */
export const PreScreenLogo = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-flex items-baseline gap-[0.28em] whitespace-nowrap leading-none ${className}`}
  >
    <span className="sr-only">Xura Pre-Screen</span>
    <span aria-hidden="true" className="font-medium tracking-[-0.02em]">
      Xura
    </span>
    <span
      aria-hidden="true"
      className="relative inline-flex pb-[0.24em] font-black tracking-[-0.055em]"
    >
      <span className="relative">
        pre
        <span className="absolute inset-x-[0.02em] -bottom-[0.02em] h-[0.09em] rounded-full bg-sr-hot" />
        <span className="absolute -bottom-[0.075em] -right-[0.1em] size-[0.2em] rounded-full bg-sr-hot ring-[0.06em] ring-sr-void" />
      </span>
      <span className="relative">
        screen
        <span className="absolute left-[0.1em] right-[0.04em] -bottom-[0.02em] h-[0.09em] rounded-full bg-current opacity-20" />
      </span>
    </span>
  </span>
);
