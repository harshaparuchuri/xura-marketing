import TextEngine from "spring-text-engine";

import { Inview } from "@/components/animation/springs/in-view";
import { CreatorWaitlistForm } from "@/components/sections/creators/creator-waitlist-form";
import { CREATORS_HERO } from "@/data/pulse-creators";

/**
 * "Power on" — the creator page hero. A full-viewport CRT glass with the
 * on-screen display (REC / channel timecode), the neon PRESCREEN wordmark
 * flickering in letter by letter, and the waitlist terminal.
 */
export const VhsHero = () => (
  <section
    aria-labelledby="main-heading"
    className="vhs-screen vhs-scanlines relative flex min-h-dvh flex-col px-6 py-6 sm:px-12"
  >
    <div
      className="flex justify-between font-vhs-mono text-xl text-vhs-osd vhs-text-osd sm:text-2xl"
      aria-hidden="true"
    >
      <span>
        <span className="text-vhs-rec">● </span>
        {CREATORS_HERO.osdLeft}
      </span>
      <span>{CREATORS_HERO.osdRight}</span>
    </div>

    <div className="relative z-10 m-auto flex w-full max-w-4xl flex-col items-center gap-6 py-16 text-center">
      <Inview
        tag="p"
        mode="once"
        from={{ opacity: 0 }}
        to={{ opacity: 1 }}
        config={{ tension: 120, friction: 20 }}
        className="font-vhs-mono text-2xl uppercase tracking-widest text-vhs-chroma"
      >
        {CREATORS_HERO.kicker}
      </Inview>

      <h1 id="main-heading" aria-label={CREATORS_HERO.h1Label}>
        <TextEngine
          tag="span"
          mode="once"
          aria-hidden="true"
          className="justify-center text-center font-vhs-neon whitespace-nowrap text-[clamp(2rem,6.4vw,6rem)] leading-display uppercase text-vhs-neon vhs-text-neon"
          letterIn={{ opacity: 1 }}
          letterOut={{ opacity: 0 }}
          letterStagger={70}
          letterConfig={{ tension: 400, friction: 12 }}
          delayIn={250}
        >
          {CREATORS_HERO.h1}
        </TextEngine>
      </h1>

      <Inview
        tag="p"
        mode="once"
        delayIn={900}
        from={{ opacity: 0, y: 12 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 180, friction: 27 }}
        className="max-w-2xl font-vhs-mono text-3xl text-vhs-text"
      >
        {CREATORS_HERO.sub}
      </Inview>

      <Inview
        tag="div"
        mode="once"
        delayIn={1100}
        from={{ opacity: 0, y: 12 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 180, friction: 27 }}
        className="w-full max-w-xl"
      >
        <CreatorWaitlistForm placement="hero" />
      </Inview>
    </div>
  </section>
);
