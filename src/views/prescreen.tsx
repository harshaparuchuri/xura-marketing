import { ScreeningCompare } from "@/components/sections/creators/screening/screening-compare";
import { ScreeningCta } from "@/components/sections/creators/screening/screening-cta";
import { SiteFooter } from "@/components/sections/site-footer";
import {
  getBreadcrumbStructuredData,
  getPreScreenStructuredData,
} from "@/utils/seo/structured-data";
import { ScreeningFaq } from "@/components/sections/creators/screening/screening-faq";
import { ScreeningFixes } from "@/components/sections/creators/screening/screening-fixes";
import { ScreeningHero } from "@/components/sections/creators/screening/screening-hero";
import { ScreeningOffer } from "@/components/sections/creators/screening/screening-offer";
import { ScreeningProduct } from "@/components/sections/creators/screening/screening-product";
import { ScreeningResources } from "@/components/sections/creators/screening/screening-resources";
import { ScreeningReport } from "@/components/sections/creators/screening/screening-report";
import { ScreeningThumbnails } from "@/components/sections/creators/screening/screening-thumbnails";
import { StickyJoin } from "@/components/sections/creators/screening/sticky-join";

/**
 * Prescreen (creator product on Xura Pulse), "Screening Room" design
 * (`/prescreen`, indexable since 2026-12-21). Built around the free-report offer: paste a
 * YouTube video (posted or not, Shorts too), get the report in 12 hours, check it against YouTube Studio. In
 * Xura's styling, dark throughout (owner, 2026-12-20): Figtree light display
 * type, ink sections with hairlines, dark FlowField bands for the hero and the
 * closing sign-up, white pills, Pulse reaction colours. `theme-sr` maps the
 * page's sr-* roles onto Xura's palette and `theme-sr-dark` makes them dark.
 * Standalone (no site nav/widgets): `data-standalone-page`. Palette: violet
 * (`palette-violet`, owner 2026-12-21), so the FlowField bands are violet.
 */
const JSON_LD = [
  getPreScreenStructuredData(),
  getBreadcrumbStructuredData([
    { name: "Home", path: "" },
    { name: "Prescreen", path: "/prescreen" },
  ]),
];

export const PreScreenView = () => (
  <div
    data-standalone-page
    className="palette-violet theme-sr theme-sr-dark min-h-dvh bg-sr-void text-sr-ink"
  >
    {JSON_LD.map((d, i) => (
      <script
        key={i}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
      />
    ))}
    <main id="main">
      <ScreeningHero />
      <ScreeningOffer />
      <ScreeningReport />
      <ScreeningThumbnails />
      <ScreeningFixes />
      <ScreeningProduct />
      <ScreeningCompare />
      <ScreeningFaq />
      <ScreeningResources />
    </main>
    <ScreeningCta />
    <SiteFooter minimal />
    <StickyJoin afterId="hero-join" targetId="join" anchorId="screening-cta" />
  </div>
);
