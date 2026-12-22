import TextEngine from "spring-text-engine";

import { Inview } from "@/components/animation/springs/in-view";
import { PreScreenLogo } from "@/components/brand/prescreen-logo";
import { FlowField } from "@/components/graphics/flow-field";
import { Cinema } from "@/components/sections/creators/screening/cinema";
import { FreeSlots } from "@/components/sections/creators/screening/free-slots";
import { HeroCta } from "@/components/sections/creators/screening/hero-cta";
import { SCREENING_HERO } from "@/data/pulse-creators";

/**
 * Prescreen hero, Xura style: a dark FlowField band (like the site's
 * other heroes) with the "Xura prescreen" wordmark (nothing else in the header, owner 2026-12-21), the offer as the kicker, a light, monochrome display headline sliding up line
 * by line, the sign-up, then the screening room (`Cinema`).
 */
const lineProps = {
  tag: "span" as const,
  mode: "once" as const,
  overflow: true,
  lineIn: { y: "0%", opacity: 1 },
  lineOut: { y: "100%", opacity: 0 },
  lineConfig: { tension: 170, friction: 26 },
  className: "display-light w-full justify-center text-center",
};

export const ScreeningHero = () => (
  <section
    aria-labelledby="main-heading"
    className="theme-sr-dark relative isolate overflow-hidden text-background"
  >
    <FlowField tone="dark" variant={1} />
    <header className="shell flex items-center justify-between gap-4 pt-6">
      <PreScreenLogo className="text-xl sm:text-2xl" />
      <div id="hero-join">
        <HeroCta targetId="screening-cta" />
      </div>
    </header>

    <div className="shell flex flex-col items-center gap-6 pt-[8vh] text-center">
      <FreeSlots
        as="kicker"
        className="rounded-full border border-background/20 px-4 py-1.5 text-sm font-medium text-background/80"
      />

      <h1 id="main-heading" className="flex w-full max-w-5xl flex-col">
        <TextEngine {...lineProps}>{SCREENING_HERO.h1[0]}</TextEngine>
        <TextEngine {...lineProps} delayIn={120}>
          {SCREENING_HERO.h1[1]}
        </TextEngine>
      </h1>

      <Inview
        tag="p"
        mode="once"
        delayIn={500}
        from={{ opacity: 0, y: 12 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 180, friction: 27 }}
        className="max-w-[54ch] text-base leading-relaxed text-background/80 md:text-lg"
      >
        {SCREENING_HERO.sub}
      </Inview>
    </div>
    <div className="shell pb-12">
      <Cinema />
    </div>
  </section>
);
