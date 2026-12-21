import Link from "next/link";

import { PreScreenShell } from "@/components/sections/creators/screening/prescreen-shell";
import { ThumbnailTester } from "@/components/sections/creators/tester/thumbnail-tester";
import { TESTER } from "@/data/prescreen-tester";
import { siteConfig } from "@/lib/site";
import { getBreadcrumbStructuredData } from "@/utils/seo/structured-data";

/**
 * `/prescreen/thumbnail-tester`: the free thumbnail tester (client leaf) in the
 * Pre-Screen shell, then what to look for and the hand-off to a real
 * pre-screen. WebApplication + BreadcrumbList JSON-LD.
 */
const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: TESTER.h1,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    description: TESTER.description,
    url: `${siteConfig.url}/prescreen/thumbnail-tester`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  },
  getBreadcrumbStructuredData([
    { name: "Home", path: "" },
    { name: "Pre-Screen", path: "/prescreen" },
    { name: "Thumbnail tester", path: "/prescreen/thumbnail-tester" },
  ]),
];

export const PreScreenThumbnailTesterView = () => (
  <PreScreenShell>
    {JSON_LD.map((d, i) => (
      <script
        key={i}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
      />
    ))}
    <section
      className="shell flex max-w-6xl flex-col gap-8 pt-12 pb-16"
      aria-labelledby="tester-title"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <h1 id="tester-title" className="display-light-md">
          {TESTER.h1}
        </h1>
        <p className="text-lg text-sr-dim">{TESTER.intro}</p>
      </div>
      <ThumbnailTester />
    </section>
    <section
      className="shell grid max-w-6xl gap-8 pb-24 md:grid-cols-2"
      aria-labelledby="tester-how"
    >
      <div>
        <h2 id="tester-how" className="text-2xl font-medium tracking-tight">
          {TESTER.how.heading}
        </h2>
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sr-ink/85 marker:text-sr-hot">
          {TESTER.how.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-sr-dim">
          {TESTER.how.guideText}{" "}
          <Link
            href={TESTER.how.guideHref}
            className="text-sr-ink underline underline-offset-4"
          >
            {TESTER.how.guideLabel}
          </Link>
        </p>
      </div>
      <aside className="flex flex-col items-start gap-4 rounded-3xl border border-sr-card-edge bg-sr-card p-7">
        <h2 className="text-2xl font-medium tracking-tight">
          {TESTER.cta.heading}
        </h2>
        <p className="text-sr-dim">{TESTER.cta.body}</p>
        <Link href={TESTER.cta.href} className="pill pill-inverse">
          {TESTER.cta.label}
        </Link>
      </aside>
    </section>
  </PreScreenShell>
);
