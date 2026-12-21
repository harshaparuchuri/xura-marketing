import { Inview } from "@/components/animation/springs/in-view";
import { FlowField } from "@/components/graphics/flow-field";
import { FreeSlots } from "@/components/sections/creators/screening/free-slots";
import { PreScreenSignup } from "@/components/sections/creators/screening/prescreen-signup";
import { SCREENING_CTA, SCREENING_HERO } from "@/data/pulse-creators";

/**
 * Closing band (`#join`): Xura's dark FlowField with the full free-report
 * sign-up. The page's footer is the main site's `SiteFooter` (owner
 * 2026-12-21), rendered after this by the view.
 */
export const ScreeningCta = () => (
  <section
    id="join"
    aria-labelledby="screening-cta"
    className="theme-sr-dark relative isolate scroll-mt-6 overflow-hidden text-background"
  >
    <FlowField tone="dark" variant={2} />
    <div className="shell flex flex-col items-center gap-6 py-24 text-center md:py-36">
      <Inview
        tag="h2"
        mode="once"
        from={{ opacity: 0, y: 14 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 180, friction: 27 }}
        id="screening-cta"
        className="display-light-md mx-auto max-w-[20ch] scroll-mt-12"
      >
        {SCREENING_CTA.heading}
      </Inview>
      <FreeSlots
        as="line"
        className="mx-auto max-w-[48ch] text-base text-background/70"
      />
      <div className="w-full max-w-4xl">
        <PreScreenSignup privacy={SCREENING_HERO.privacy} />
      </div>
    </div>
  </section>
);
