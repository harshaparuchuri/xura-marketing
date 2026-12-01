import { AppBoardPreview, AppCreateChat, AppManagePanel, AppSetupPanel, HiringAppMobile } from "@/components/graphics/app-builder-previews";
import { HiringAppPreview } from "@/components/graphics/hiring-app-preview";
import { AppsAnatomy, AppsCompare, AppsDevices, AppsExamples, AppsSteps } from "@/components/sections/apps/apps-sections";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { SplitSection } from "@/components/sections/shared/depth-sections";
import { FaqSection } from "@/components/sections/shared/faq-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { SiteFooter } from "@/components/sections/site-footer";
import { APPS_BUILD, APPS_CREATE, APPS_FAQ, APPS_HERO, APPS_MANAGE, APPS_SETUP } from "@/data/apps";

/**
 * Apps view (/apps, ADR-0040, lifecycle ADR 2026-12-01): hero with the Hiring
 * pipeline app → how it's built (overview) → 01 Create → 02 Set up →
 * 03 Build → desktop and mobile → 04 Manage → what's in every app →
 * examples → apps vs flows vs AI employees → FAQ → closing.
 */
export const AppsView = () => (
  <div className="palette-teal">
    <main>
      <PageHero id="apps-h1" title={APPS_HERO.h1} sub={APPS_HERO.sub} path="/apps" name="Apps" variant={1}>
        <HiringAppPreview />
      </PageHero>
      <AppsSteps />
      <SplitSection id="apps-create-heading" {...APPS_CREATE} variant={0} visual={<AppCreateChat />} />
      <SplitSection id="apps-setup-heading" {...APPS_SETUP} variant={2} visual={<AppSetupPanel />} flip />
      <SplitSection id="apps-build-heading" {...APPS_BUILD} variant={1} visual={<AppBoardPreview />} />
      <AppsDevices desktop={<HiringAppPreview />} phone={<HiringAppMobile />} />
      <SplitSection id="apps-manage-heading" {...APPS_MANAGE} variant={0} visual={<AppManagePanel />} flip />
      <AppsAnatomy />
      <AppsExamples />
      <AppsCompare />
      <FaqSection id="apps-faq" items={APPS_FAQ} />
      <CtaBand id="apps-cta" heading="Build your first app now." sub="Start with a 2-day bootcamp. See it live in 2 weeks." />
    </main>
    <SiteFooter />
  </div>
);
