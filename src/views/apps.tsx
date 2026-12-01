import {
  AppBoardPreview,
  AppCreateChat,
  AppManagePanel,
  AppSetupPanel,
  HiringAppMobile,
} from "@/components/graphics/app-builder-previews";
import { ScreenFit } from "@/components/common/screen-fit";
import { HiringAppPreview } from "@/components/graphics/hiring-app-preview";
import {
  AppsAnatomy,
  AppsCompare,
  AppsDevices,
  AppsExamples,
  AppsSteps,
} from "@/components/sections/apps/apps-sections";
import { AppsAlerts, AppsBrand } from "@/components/sections/apps/apps-reach";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { SplitSection } from "@/components/sections/shared/depth-sections";
import { FaqSection } from "@/components/sections/shared/faq-section";
import { PageHero } from "@/components/sections/shared/page-hero";
import { SiteFooter } from "@/components/sections/site-footer";
import {
  APPS_BUILD,
  APPS_CREATE,
  APPS_FAQ,
  APPS_HERO,
  APPS_MANAGE,
  APPS_SETUP,
} from "@/data/apps";

/**
 * Apps view (/apps, ADR-0040, lifecycle ADR 2026-12-01): hero with the Hiring
 * pipeline app → how it's built (overview) → 01 Create → 02 Set up →
 * 03 Build → desktop and mobile → branding → 04 Manage → notifications
 * (Teams, WhatsApp, email) → what's in every app →
 * examples → apps vs flows vs AI employees → FAQ → closing.
 */
export const AppsView = () => (
  <div className="palette-teal">
    <main>
      <PageHero
        id="apps-h1"
        title={APPS_HERO.h1}
        sub={APPS_HERO.sub}
        path="/apps"
        name="Apps"
        variant={1}
      >
        <ScreenFit width={50} height={31.25}>
          <HiringAppPreview className="h-[31.25rem] w-[50rem]" />
        </ScreenFit>
      </PageHero>
      <AppsSteps />
      <SplitSection
        id="apps-create-heading"
        {...APPS_CREATE}
        variant={0}
        visual={
          <ScreenFit width={40} height={25}>
            <AppCreateChat />
          </ScreenFit>
        }
      />
      <SplitSection
        id="apps-setup-heading"
        {...APPS_SETUP}
        variant={2}
        visual={
          <ScreenFit width={40} height={25}>
            <AppSetupPanel />
          </ScreenFit>
        }
        flip
      />
      <SplitSection
        id="apps-build-heading"
        {...APPS_BUILD}
        variant={1}
        visual={
          <ScreenFit width={40} height={25}>
            <AppBoardPreview />
          </ScreenFit>
        }
      />
      <AppsDevices
        desktop={
          <ScreenFit width={50} height={31.25}>
            <HiringAppPreview className="h-[31.25rem] w-[50rem]" />
          </ScreenFit>
        }
        phone={
          <ScreenFit width={18} height={37}>
            <HiringAppMobile />
          </ScreenFit>
        }
      />
      <AppsBrand />
      <SplitSection
        id="apps-manage-heading"
        {...APPS_MANAGE}
        variant={0}
        visual={
          <ScreenFit width={40} height={25}>
            <AppManagePanel />
          </ScreenFit>
        }
        flip
      />
      <AppsAlerts />
      <AppsAnatomy />
      <AppsExamples />
      <AppsCompare />
      <FaqSection id="apps-faq" items={APPS_FAQ} />
      <CtaBand
        id="apps-cta"
        heading="Build your first app now."
        sub="Start with a 2-day bootcamp. See it live in 2 weeks."
      />
    </main>
    <SiteFooter />
  </div>
);
