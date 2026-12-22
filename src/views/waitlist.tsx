import Link from "next/link";

import { PreScreenLogo } from "@/components/brand/prescreen-logo";
import { FlowField } from "@/components/graphics/flow-field";
import { WaitlistStatus } from "@/components/sections/creators/waitlist/waitlist-status";
import { SiteFooter } from "@/components/sections/site-footer";
import { WAITLIST } from "@/data/waitlist";

/**
 * `/waitlist`: the success page after the Prescreen sign-up (owner
 * 2026-12-23). Prescreen's violet dark look, standalone, noindex: a
 * confirmation band with what happens next, and nothing else to click away to
 * (owner: no guides or tools here; those stay on `/prescreen`). FlowField
 * with `glow` (same grain and grid, one soft light): its usual violet band would
 * repeat the footer's right below.
 */
export const WaitlistView = () => (
  <div
    data-standalone-page
    className="palette-violet theme-sr theme-sr-dark min-h-dvh bg-sr-void text-sr-ink"
  >
    <main id="main" className="relative z-10 -mb-px">
      <section
        aria-labelledby="waitlist-title"
        className="relative isolate overflow-hidden text-background"
      >
        <FlowField tone="dark" variant={1} glow />
        <div className="shell flex items-center justify-between gap-4 pt-6">
          <Link href="/prescreen" aria-label="Xura Prescreen home">
            <PreScreenLogo className="text-xl sm:text-2xl" />
          </Link>
        </div>
        <div className="shell flex flex-col items-center gap-5 pb-20 pt-16 text-center md:pb-28 md:pt-24">
          <h1 id="waitlist-title" className="display-light">
            {WAITLIST.h1}
          </h1>
          <WaitlistStatus />
          <Link href={WAITLIST.again.href} className="pill pill-inverse mt-4">
            {WAITLIST.again.label}
          </Link>
        </div>
      </section>
    </main>
    <SiteFooter minimal />
  </div>
);
