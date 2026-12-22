import TextEngine from "spring-text-engine";

import { Inview } from "@/components/animation/springs/in-view";
import { PreScreenLogo } from "@/components/brand/pre-screen-logo";
import { FlowField } from "@/components/graphics/flow-field";
import { Cinema } from "@/components/sections/creators/screening/cinema";
import { FreeSlots } from "@/components/sections/creators/screening/free-slots";
import { HeroLinkForm } from "@/components/sections/creators/screening/hero-link-form";
import { SCREENING_HERO } from "@/data/pulse-creators";

/**
 * Pre-Screen hero, Xura style: a dark FlowField band (like the site's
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
    <header className="shell flex items-center pt-7">
      <PreScreenLogo className="text-xl sm:text-2xl" />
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

      <Inview
        tag="div"
        mode="once"
        delayIn={650}
        from={{ opacity: 0, y: 12 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 180, friction: 27 }}
        id="hero-join"
        className="w-full max-w-lg"
      >
        <HeroLinkForm targetId="screening-cta" />
      </Inview>
    </div>
    <div className="shell pb-12">
      <Cinema />
    </div>
  </section>
);
