"use client";

import { animated, to, useTransition } from "@react-spring/web";
import { forwardRef, useImperativeHandle, useState } from "react";

/**
 * Reaction bubbles over the hero audience. Owns its own state so a new
 * bubble re-renders only this layer, never `Cinema` (re-rendering `Cinema`
 * from its loop froze its scroll spring). `Cinema` calls `push` via a ref.
 */
export type BubbleTone = "idle" | "drop" | "spike" | "warn";
export type Bubble = {
  id: number;
  x: number;
  y: number;
  text: string;
  tone: BubbleTone;
};
export type BubblesHandle = { push: (b: Bubble) => void };

/** Dark glass chips; the moment's kind shows only as a small dot. */
const DOT: Record<BubbleTone, string> = {
  idle: "bg-sr-dim",
  drop: "bg-sr-hot",
  spike: "bg-sr-good",
  warn: "bg-sr-dim",
};

export const CinemaBubbles = forwardRef<BubblesHandle>(
  function CinemaBubbles(_, ref) {
    const [bubbles, setBubbles] = useState<Bubble[]>([]);
    useImperativeHandle(ref, () => ({
      push: (b) => {
        setBubbles((list) =>
          list.some((x) => x.text === b.text)
            ? list
            : [...list.slice(window.innerWidth < 640 ? -1 : -2), b],
        );
        window.setTimeout(
          () => setBubbles((list) => list.filter((x) => x.id !== b.id)),
          2300,
        );
      },
    }));
    const pops = useTransition(bubbles, {
      keys: (b) => b.id,
      from: { opacity: 0, y: 10, k: 0.6 },
      enter: { opacity: 1, y: 0, k: 1 },
      leave: { opacity: 0, y: -14, k: 0.9 },
      config: { tension: 320, friction: 22 },
    });
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {pops((style, b) => (
          <animated.span
            className="absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sr-card-edge bg-sr-card/85 px-3 py-1 text-xs text-sr-ink backdrop-blur"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              opacity: style.opacity,
              transform: to(
                [style.y, style.k],
                (y, k) => `translate(-50%, calc(-100% + ${y}px)) scale(${k})`,
              ),
            }}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${DOT[b.tone]}`}
            />
            {b.text}
          </animated.span>
        ))}
      </div>
    );
  },
);
