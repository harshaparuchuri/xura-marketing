"use client";

import { animated, useSpring } from "@react-spring/web";
import { useCallback } from "react";

import { ProgressTrigger } from "@/components/animation/springs/progress-trigger";
import { CrtFrame } from "@/components/sections/creators/crt-frame";
import { CREATORS_NOW_PLAYING, retentionAt } from "@/data/pulse-creators";

/**
 * "Now playing" — the sample video on a CRT, scrubbed by scroll. As the
 * section passes, a spring drives the playhead, the timecode, the share of
 * the 200 viewers still watching and the attention curve under the TV.
 * One spring value (`p`, 0–1) feeds every readout; no React re-renders.
 */
const { retention, durationSec, viewers, file, heading } = CREATORS_NOW_PLAYING;

function timecode(p: number): string {
  const s = Math.round(p * durationSec);
  return `00:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

const CURVE = retention
  .map((r, i) => `${i === 0 ? "M" : "L"}${(i / (retention.length - 1)) * 1000} ${120 - r * 110}`)
  .join(" ");

export const NowPlaying = () => {
  const [{ p }, api] = useSpring(() => ({ p: 0, config: { tension: 120, friction: 26 } }));
  const onChange = useCallback(
    ({ progress }: { progress: number }) => api.start({ p: progress }),
    [api],
  );

  return (
    <ProgressTrigger
      tag="section"
      start="top bottom"
      end="bottom center"
      onChange={onChange}
      aria-labelledby="creators-now-playing"
      className="mx-auto w-full max-w-5xl px-6 py-24"
    >
      <h2 id="creators-now-playing" className="mb-8 text-center font-vhs-mono text-4xl uppercase text-vhs-label">
        {heading}
      </h2>

      <CrtFrame caption={`PULSE-VISION · ${viewers.toLocaleString("en-US")} VIEWERS`}>
        <div className="absolute inset-x-5 top-4 z-10 flex justify-between font-vhs-mono text-2xl text-vhs-osd vhs-text-osd">
          <span>▶ PLAY</span>
          <animated.span aria-hidden="true">{p.to(timecode)}</animated.span>
        </div>
        <p className="absolute inset-0 grid place-items-center px-4 text-center font-vhs-mono text-xl sm:text-2xl tracking-widest text-vhs-dim">
          {file}
        </p>
        <animated.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 z-10 h-1.5 w-full origin-left bg-vhs-neon shadow-vhs-neon"
          style={{ transform: p.to((v) => `scaleX(${v})`) }}
        />
      </CrtFrame>

      <figure className="mt-8">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="h-28 w-full" aria-hidden="true">
          <animated.path
            d={CURVE}
            pathLength={1}
            fill="none"
            stroke="var(--vhs-neon)"
            strokeWidth={3}
            strokeDasharray="1"
            strokeDashoffset={p.to((v) => 1 - v)}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <figcaption className="mt-2 grid grid-cols-[auto_1fr_auto] gap-3 font-vhs-mono text-2xl text-vhs-dim">
          <span>0:00</span>
          <span className="text-center">
            STILL WATCHING{" "}
            <animated.span className="text-vhs-neon">
              {p.to((v) => `${Math.round(retentionAt(v) * 100)}%`)}
            </animated.span>
          </span>
          <span>8:24</span>
        </figcaption>
      </figure>
    </ProgressTrigger>
  );
};
