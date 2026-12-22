"use client";

import { animated, useSpring } from "@react-spring/web";

import { FREE_REPORTS } from "@/data/pulse-creators";
import { useFreeSlots } from "@/hooks/use-free-slots";

/**
 * The live free-report count (`useFreeSlots`, read from the lead sheet).
 * `kicker`: the hero pill, with a playhead track that empties as slots go. It
 * only appears once the sheet gives a real count (springs in); until then, or
 * if the sheet can't say, it keeps its space but stays invisible (owner
 * 2026-12-21: a pill with no number adds nothing).
 * `line`: one sentence for the closing band; without a count it states the cap.
 */
interface FreeSlotsProps {
  as: "kicker" | "line";
  className?: string;
}

export const FreeSlots = ({ as, className }: FreeSlotsProps) => {
  const slots = useFreeSlots();
  const cap = slots?.cap ?? FREE_REPORTS.cap;
  const copy = FREE_REPORTS[as === "kicker" ? "kicker" : "cta"];
  const text = !slots
    ? copy.unknown(cap)
    : slots.left === 0
      ? copy.full(cap)
      : copy.open(slots.left, cap);
  const share = slots ? slots.left / slots.cap : 1;
  const bar = useSpring({ share, config: { tension: 120, friction: 22 } });
  const shown = useSpring({
    opacity: slots ? 1 : 0,
    config: { tension: 120, friction: 20 },
  });

  if (as === "line") {
    return (
      <p aria-live="polite" className={className}>
        {text}
      </p>
    );
  }

  return (
    <animated.p
      aria-live="polite"
      aria-hidden={slots ? undefined : true}
      style={{ opacity: shown.opacity }}
      className={`inline-flex items-center gap-3 ${slots ? "" : "invisible"} ${className ?? ""}`}
    >
      <span className="tabular-nums">{text}</span>
      {slots && slots.left > 0 ? (
        <span
          aria-hidden="true"
          className="h-1 w-14 overflow-hidden rounded-full bg-background/20"
        >
          <animated.span
            className="block h-full origin-left rounded-full bg-sr-hot"
            style={{ transform: bar.share.to((v) => `scaleX(${v})`) }}
          />
        </span>
      ) : null}
    </animated.p>
  );
};
