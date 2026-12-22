"use client";

import { animated, useSpring } from "@react-spring/web";
import { useMemo, useSyncExternalStore } from "react";

import { WAITLIST, WAITLIST_COPY } from "@/data/waitlist";
import { parseReceipt, rawReceipt } from "@/lib/signup-receipt";

/**
 * The part of `/waitlist` that depends on the sign-up: the line under the
 * heading, the video they sent, and the three next steps on the Prescreen
 * scrub bar (played up to the first step, springs in once). Without a receipt
 * in this tab it shows neutral copy.
 */
const noSubscribe = () => () => undefined;

export const WaitlistStatus = () => {
  const raw = useSyncExternalStore(noSubscribe, rawReceipt, () => null);
  const receipt = useMemo(() => parseReceipt(raw), [raw]);
  const kind = !receipt ? "unknown" : receipt.full ? "batch" : "report";
  const { sub, steps } = WAITLIST_COPY[kind];
  const { played } = useSpring({
    from: { played: 0 },
    to: { played: 1 },
    delay: 350,
    config: { tension: 60, friction: 20 },
  });

  return (
    <>
      <p className="max-w-[46ch] text-balance text-base leading-relaxed text-background/80 md:text-lg">
        {sub}
      </p>
      {receipt?.id ? (
        <p className="rounded-full border border-background/20 px-4 py-1.5 text-sm text-background/80">
          {WAITLIST.videoLabel}: youtu.be/{receipt.id}
        </p>
      ) : null}

      <section
        aria-labelledby="waitlist-next"
        className="mt-6 w-full max-w-4xl rounded-3xl border border-sr-card-edge bg-sr-card/80 p-6 text-left backdrop-blur sm:p-8"
      >
        <h2 id="waitlist-next" className="text-lg font-medium">
          {WAITLIST.stepsLabel}
        </h2>
        <div
          aria-hidden="true"
          className="relative mt-6 hidden h-1 rounded-full bg-sr-card-edge md:block"
        >
          <animated.span
            className="absolute inset-y-0 left-0 w-1/6 origin-left rounded-full bg-sr-hot"
            style={{ transform: played.to((v) => `scaleX(${v})`) }}
          />
          <animated.span
            className="absolute left-1/6 top-1/2 -ml-2 -mt-2 size-4 rounded-full bg-sr-hot"
            style={{ transform: played.to((v) => `scale(${v})`) }}
          />
        </div>
        <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-1.5">
              <span
                aria-hidden="true"
                className={`text-sm font-semibold tabular-nums ${i === 0 ? "text-sr-hot" : "text-sr-dim"}`}
              >
                {i + 1}
              </span>
              <h3 className="font-medium leading-snug">{step.title}</h3>
              <p className="text-sm leading-relaxed text-sr-dim">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
};
