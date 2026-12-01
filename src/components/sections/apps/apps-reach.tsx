import { ScreenFit } from "@/components/common/screen-fit";
import {
  AppBrandTile,
  EmailAlert,
  TeamsAlert,
  WhatsAppAlert,
} from "@/components/graphics/app-reach-previews";
import { HazeField } from "@/components/graphics/haze-field";
import { Reveal, SectionHead } from "@/components/sections/home/reveal";
import { APPS_ALERTS, APPS_BRAND } from "@/data/apps";

/** Branding — the same app re-themed by three brand kits. */
export const AppsBrand = () => (
  <section
    aria-labelledby="apps-brand-heading"
    className="relative isolate overflow-hidden py-24 md:py-32"
  >
    <HazeField variant={2} />
    <div className="shell">
      <SectionHead
        id="apps-brand-heading"
        label={APPS_BRAND.label}
        heading={APPS_BRAND.heading}
        lead={APPS_BRAND.lead}
        center
      />
      <ul className="mx-auto mt-14 grid max-w-[64rem] gap-6 md:grid-cols-3">
        {APPS_BRAND.kits.map((k, i) => (
          <Reveal key={k.company} tag="li" delay={i * 60}>
            <ScreenFit width={20} height={17.5}>
              <AppBrandTile {...k} />
            </ScreenFit>
            <p className="mt-4 text-center text-sm text-muted">
              {k.company} brand kit
            </p>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

const ALERTS = [TeamsAlert, WhatsAppAlert, EmailAlert] as const;

/** Notifications — app alerts in Teams, WhatsApp and email. */
export const AppsAlerts = () => (
  <section
    aria-labelledby="apps-alerts-heading"
    className="relative isolate overflow-hidden border-t border-line py-24 md:py-32"
  >
    <HazeField variant={0} />
    <div className="shell">
      <SectionHead
        id="apps-alerts-heading"
        label={APPS_ALERTS.label}
        heading={APPS_ALERTS.heading}
        lead={APPS_ALERTS.lead}
        center
      />
      <ul className="mx-auto mt-14 grid max-w-[64rem] gap-8 md:grid-cols-3">
        {APPS_ALERTS.channels.map((c, i) => {
          const Screen = ALERTS[i];
          return (
            <Reveal
              key={c.title}
              tag="li"
              delay={i * 60}
              className="mx-auto w-full max-w-[22rem]"
            >
              <ScreenFit width={20} height={25}>
                <Screen />
              </ScreenFit>
              <h3 className="mt-6 text-base font-medium">{c.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {c.body}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);
