"use client";

import { animated, useTransition } from "@react-spring/web";
import { useCallback, useRef, useState } from "react";

import { OrbMenu } from "@/components/common/orb-menu";
import { DECK_FORM } from "@/data/deck";
import {
  markDeckPromptDone,
  useDeckAutoOpen,
} from "@/hooks/use-deck-auto-open";
import { trackEvent } from "@/lib/analytics";

/**
 * MobileDeckPrompt — the phone version of the orb's deck form (ADR 2026-12-01).
 * Phones don't show the orb, and a pop-up covering the page on mobile counts
 * as an intrusive interstitial for Google, so this is two steps:
 *
 * 1. After 20 s (`useDeckAutoOpen`, phones only) a slim bar slides up from the
 *    bottom: "Get the Xura capabilities deck" with a ✕.
 * 2. Tapping it opens the same form (`OrbMenu variant="sheet"`) as a bottom
 *    sheet over a dimmed page; submitting downloads the PDF.
 *
 * Once per visit; ✕ dismisses it for the visit. Hidden from `md` up.
 */
export const MobileDeckPrompt = () => {
  const [bar, setBar] = useState(false);
  const [sheet, setSheet] = useState(false);
  const barRef = useRef<HTMLButtonElement>(null);

  const showBar = useCallback(() => {
    trackEvent("deck_bar_shown");
    setBar(true);
  }, []);
  useDeckAutoOpen("(max-width: 767.98px)", showBar);

  const closeSheet = useCallback(() => setSheet(false), []);
  const noop = useCallback(() => undefined, []);

  const barIn = useTransition(bar && !sheet, {
    from: { y: 96, opacity: 0 },
    enter: { y: 0, opacity: 1 },
    leave: { y: 96, opacity: 0 },
    config: { tension: 260, friction: 26 },
  });
  const dim = useTransition(sheet, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
    config: { tension: 260, friction: 30 },
  });

  return (
    <div className="md:hidden">
      {barIn(
        (style, shown) =>
          shown && (
            <animated.div
              className="fixed inset-x-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-foreground p-1.5 pl-2 text-background shadow-product"
              style={{
                opacity: style.opacity,
                transform: style.y.to((y) => `translate3d(0, ${y}px, 0)`),
              }}
            >
              <button
                ref={barRef}
                type="button"
                data-deck-trigger
                onClick={() => {
                  setSheet(true);
                  setBar(false);
                }}
                aria-haspopup="dialog"
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background/15"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {DECK_FORM.heading}
                  </span>
                  <span className="block text-xs text-background/60">
                    {DECK_FORM.meta.join(" · ")}
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  markDeckPromptDone();
                  setBar(false);
                }}
                aria-label="Dismiss"
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-background/70 transition-colors duration-[var(--duration-fast)] ease-entrance hover:text-background"
              >
                ✕
              </button>
            </animated.div>
          ),
      )}

      {dim(
        (style, shown) =>
          shown && (
            <animated.div
              aria-hidden
              className="fixed inset-0 z-40 bg-foreground/50"
              style={{ opacity: style.opacity }}
            />
          ),
      )}

      <OrbMenu
        open={sheet}
        onClose={closeSheet}
        returnFocus={noop}
        variant="sheet"
      />
    </div>
  );
};
