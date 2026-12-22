"use client";

import { PRE_SCREEN_FORM } from "@/data/pulse-creators";
import { useFreeSlots } from "@/hooks/use-free-slots";
import { requestSignup } from "@/hooks/use-signup-handoff";
import { trackEvent } from "@/lib/analytics";
import { scrollTo } from "@/utils/scroll-to";

/**
 * The page's primary call to action, top right of the hero header (owner
 * 2026-12-21: one button, no text box, in the empty header corner). Scrolls to the closing heading (48 px of room above it) and hands off
 * to the sign-up form, which focuses its first field. A real link to
 * `#targetId`, so it still works before hydration or without JavaScript.
 */
export const HeroCta = ({ targetId }: { targetId: string }) => {
  const full = useFreeSlots()?.left === 0;
  return (
    <a
      href={`#${targetId}`}
      onClick={(e) => {
        const el = document.getElementById(targetId);
        if (!el) return;
        e.preventDefault();
        trackEvent("prescreen_cta", { placement: "hero" });
        scrollTo(
          Math.max(0, el.getBoundingClientRect().top + window.scrollY - 48),
        );
        requestSignup();
      }}
      className="pill pill-inverse shrink-0"
    >
      {full ? PRE_SCREEN_FORM.submitFull : PRE_SCREEN_FORM.submit}
    </a>
  );
};
