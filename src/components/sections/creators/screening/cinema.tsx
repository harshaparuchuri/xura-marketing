"use client";

import { animated, useSpring } from "@react-spring/web";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ProgressTrigger } from "@/components/animation/springs/progress-trigger";
import {
  freshViewers,
  layout,
  paint,
  step,
} from "@/components/sections/creators/screening/cinema-audience";
import { CinemaBubbles } from "@/components/sections/creators/screening/cinema-bubbles";
import type {
  BubbleTone,
  BubblesHandle,
} from "@/components/sections/creators/screening/cinema-bubbles";
import {
  CINEMA_BUBBLES,
  CREATORS_MEDIA,
  CREATORS_NOW_PLAYING,
  REPORT_MOMENTS,
  SAMPLE_VIDEO,
  retentionAt,
} from "@/data/pulse-creators";
import { useLoopInView } from "@/hooks/animation/use-loop-in-view";
import { useWindowWidth } from "@/hooks/use-window-size";

/**
 * The screening room: the sample video small and dim at the back, the
 * audience big in front. Viewers are alive (spring physics per viewer: they
 * shift, lean in (green rim), and slide out of their seats (orange rim, leaving
 * an empty seat) when retention
 * drops past them as you scroll), and reaction bubbles pop up keyed to the
 * video's moments (0:42 drop, 3:10 rewind, false ending; `CinemaBubbles`, own
 * state so this component never re-renders from the loop). The loop runs only
 * on screen and not at all under reduced motion.
 */
const { durationSec } = CREATORS_NOW_PLAYING;
const clock = (p: number) => {
  const s = Math.round(p * durationSec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
function phase(p: number): BubbleTone {
  for (const m of REPORT_MOMENTS)
    if (p > m.at - 0.005 && p < m.at + 0.12) return m.kind;
  return "idle";
}

export const Cinema = () => {
  const width = useWindowWidth();
  const small = Boolean(width && width < 640);
  // A representative house, not one seat per viewer: fewer, bigger seats read as a theatre.
  // "Still watching" comes from the retention curve, so the % holds whatever the seat count.
  const rows = 5;
  const perRow = small ? 9 : 14;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Ambient light: the playing frame, averaged on a tiny canvas, eased toward each sample.
  const ambient = useRef({
    probe: null as HTMLCanvasElement | null,
    rgb: [255, 90, 78],
    target: [255, 90, 78],
    next: 0,
  });
  const pRef = useRef(0);
  const sim = useRef({
    seats: layout(1, 1, 1).seats,
    viewers: freshViewers(0),
    height: 0,
    w: 0,
    last: 0,
    nextBubble: 0,
    id: 0,
  });
  const bubblesRef = useRef<BubblesHandle>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setStill(reduce);
    if (reduce) videoRef.current?.pause();
  }, []);

  const frame = useCallback(
    (now: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || !canvas.clientWidth) return;
      const s = sim.current;
      const w = canvas.clientWidth;
      if (
        s.w !== w ||
        s.seats.length === 0 ||
        s.viewers.length !== s.seats.length
      ) {
        const l = layout(w, rows, perRow);
        Object.assign(s, {
          seats: l.seats,
          height: l.height,
          w,
          viewers: freshViewers(l.seats.length),
        });
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.height !== Math.round(s.height * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(s.height * dpr);
        canvas.style.height = `${s.height}px`;
      }
      const dt = Math.min(0.05, s.last ? (now - s.last) / 1000 : 0.016);
      s.last = now;
      step(s.seats, s.viewers, pRef.current, now, dt);
      const amb = ambient.current;
      const video = videoRef.current;
      if (video && video.readyState >= 2 && now > amb.next) {
        amb.probe ??= document.createElement("canvas");
        amb.probe.width = amb.probe.height = 8;
        const pctx = amb.probe.getContext("2d", { willReadFrequently: true });
        if (pctx) {
          pctx.drawImage(video, 0, 0, 8, 8);
          const d = pctx.getImageData(0, 0, 8, 8).data;
          const sum = [0, 0, 0];
          for (let i = 0; i < d.length; i += 4)
            for (let c = 0; c < 3; c++) sum[c] += d[i + c];
          const avg = sum.map((v) => v / (d.length / 4));
          const peak = Math.max(...avg, 1);
          amb.target = avg.map((v) => Math.min(255, (v / peak) * 235)); // keep the hue, lift to a lit level
        }
        amb.next = now + 180;
      }
      amb.rgb = amb.rgb.map(
        (v, c) => v + (amb.target[c] - v) * Math.min(1, dt * 2.5),
      );
      const [ar, ag, ab] = amb.rgb.map(Math.round);
      stageRef.current?.style.setProperty("--ambient-rgb", `${ar} ${ag} ${ab}`);
      // Rim light from the screen: white, tinted 40% toward the playing frame.
      const rim = `rgb(${amb.rgb.map((v) => Math.round(v * 0.4 + 255 * 0.6)).join(" ")})`;
      const css = getComputedStyle(canvas);
      const tone = (v: string) => css.getPropertyValue(v).trim();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, s.height);
      paint(ctx, s.seats, s.viewers, {
        body: tone("--sr-void"),
        seat: tone("--sr-card-edge"),
        rim,
        good: tone("--sr-good"),
        hot: tone("--sr-hot"),
      });

      if (now > s.nextBubble) {
        const kind = phase(pRef.current);
        const pool = CINEMA_BUBBLES[kind];
        const present = s.seats
          .map((seat, i) => ({ seat, v: s.viewers[i] }))
          .filter(
            ({ seat, v }) => v && v.present > 0.8 && seat.y > s.height * 0.35,
          );
        const pick = present[Math.floor(Math.random() * present.length)];
        if (pick) {
          bubblesRef.current?.push({
            id: ++s.id,
            x: Math.min(82, Math.max(18, (pick.seat.x / w) * 100)),
            y: ((pick.seat.y - pick.seat.size * 0.7) / s.height) * 100,
            text: pool[Math.floor(Math.random() * pool.length)],
            tone: kind,
          });
        }
        s.nextBubble = now + (kind === "idle" ? 1300 : 750);
      }
    },
    [rows, perRow],
  );

  useLoopInView(
    roomRef as React.RefObject<HTMLDivElement>,
    still ? () => undefined : frame,
    { framerate: 16 },
  );
  useEffect(() => {
    if (still) requestAnimationFrame(() => frame(performance.now()));
  }, [still, frame, width]);

  // `[]`: without deps the spring would reset to 0 on every re-render (each bubble re-renders).
  const [{ p }, api] = useSpring(
    () => ({ p: 0, config: { tension: 110, friction: 26 } }),
    [],
  );
  const onChange = useCallback(
    ({ progress }: { progress: number }) =>
      api.start({ p: progress, onChange: (r) => (pRef.current = r.value.p) }),
    [api],
  );
  const watching = useMemo(
    () => p.to((v) => `${Math.round(retentionAt(v) * 100)}%`),
    [p],
  );

  return (
    <ProgressTrigger
      start="top center"
      end="center center"
      onChange={onChange}
      className="relative mx-auto mt-8 w-full max-w-6xl"
    >
      <div ref={stageRef} className="relative">
        <div className="relative">
          <figure className="sr-screen-glow relative z-0 mx-auto w-[64%] max-w-md overflow-hidden rounded-lg ring-1 ring-sr-card-edge sm:w-[36%]">
            <video
              ref={videoRef}
              className="block aspect-video h-auto w-full object-cover"
              poster={CREATORS_MEDIA.screen.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Sample video playing: a creator presents to camera, a phone unboxing, then a night camera test"
            >
              <source
                src={CREATORS_MEDIA.screen.mobileSrc}
                media="(max-width: 640px)"
                type="video/mp4"
              />
              <source src={CREATORS_MEDIA.screen.src} type="video/mp4" />
            </video>
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-sr-void/50"
            />
            <figcaption className="absolute inset-x-0 top-0 flex justify-between p-2 text-[0.625rem] font-semibold text-sr-ink sm:p-3 sm:text-xs">
              <span>▶ {SAMPLE_VIDEO.title}</span>
              <animated.span className="tabular-nums">
                {p.to(clock)}
              </animated.span>
            </figcaption>
            <animated.div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-1 w-full origin-left bg-sr-hot"
              style={{ transform: p.to((v) => `scaleX(${v})`) }}
            />
          </figure>
        </div>

        <div ref={roomRef} className="relative mx-auto mt-2 max-w-4xl">
          {/* The room: the hero band fades to near-black behind the audience, so the screen is the light. */}
          <span
            aria-hidden="true"
            className="absolute -inset-x-[50vw] -top-16 -bottom-[40rem] bg-gradient-to-b from-transparent via-sr-void/85 via-15% to-sr-void"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="relative block w-full"
          />
          <CinemaBubbles ref={bubblesRef} />
        </div>
      </div>
      <p className="relative mt-4 text-center text-sm text-sr-dim">
        Scroll to play · still watching{" "}
        <animated.span className="font-bold tabular-nums text-sr-hot">
          {watching}
        </animated.span>
      </p>
    </ProgressTrigger>
  );
};
