import Link from "next/link";

import { PreScreenShell } from "@/components/sections/creators/screening/prescreen-shell";
import {
  PRESCREEN_GUIDES,
  PRESCREEN_GUIDES_INDEX,
  getGuide,
} from "@/data/prescreen-guides";
import { getBreadcrumbStructuredData } from "@/utils/seo/structured-data";

/**
 * Pre-Screen guides: the index (`/prescreen/guides`) and one article per guide
 * (`/prescreen/guides/[slug]`), in the Pre-Screen shell. Server-rendered text,
 * one h1, h2 per section, Article + BreadcrumbList JSON-LD.
 */
const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

const crumbs = (extra: { name: string; path: string }[] = []) =>
  getBreadcrumbStructuredData([
    { name: "Home", path: "" },
    { name: "Pre-Screen", path: "/prescreen" },
    { name: "Guides", path: "/prescreen/guides" },
    ...extra,
  ]);

const GuideCards = ({ exclude }: { exclude?: string }) => (
  <ul className="grid gap-4 md:grid-cols-3">
    {PRESCREEN_GUIDES.filter((g) => g.slug !== exclude).map((g) => (
      <li key={g.slug}>
        <Link
          href={`/prescreen/guides/${g.slug}`}
          className="flex h-full flex-col gap-2 rounded-2xl border border-sr-card-edge bg-sr-card p-6 transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-sr-dim"
        >
          <span className="text-lg font-medium leading-snug">{g.h1}</span>
          <span className="text-sm text-sr-dim">{g.description}</span>
        </Link>
      </li>
    ))}
  </ul>
);

export const PreScreenGuidesView = () => (
  <PreScreenShell>
    <JsonLd data={crumbs()} />
    <section
      className="shell flex max-w-5xl flex-col gap-10 pt-16 pb-24"
      aria-labelledby="guides-title"
    >
      <div className="flex max-w-2xl flex-col gap-3">
        <h1 id="guides-title" className="display-light-md">
          {PRESCREEN_GUIDES_INDEX.h1}
        </h1>
        <p className="text-lg text-sr-dim">{PRESCREEN_GUIDES_INDEX.intro}</p>
      </div>
      <GuideCards />
    </section>
  </PreScreenShell>
);

export const PreScreenGuideView = ({ slug }: { slug: string }) => {
  const guide = getGuide(slug);
  if (!guide) return null;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: "Xura AI" },
  };
  return (
    <PreScreenShell>
      <JsonLd data={article} />
      <JsonLd
        data={crumbs([
          { name: guide.h1, path: `/prescreen/guides/${guide.slug}` },
        ])}
      />
      <article className="shell max-w-3xl pt-12 pb-20">
        <nav aria-label="Breadcrumb" className="text-sm text-sr-dim">
          <Link
            href="/prescreen/guides"
            className="underline-offset-4 hover:underline"
          >
            Guides
          </Link>
        </nav>
        <h1 className="display-light-md mt-4">{guide.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-sr-dim">
          {guide.intro}
        </p>
        {guide.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="text-2xl font-medium tracking-tight">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p
                key={p.slice(0, 32)}
                className="mt-4 leading-relaxed text-sr-ink/85"
              >
                {p}
              </p>
            ))}
            {s.points ? (
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-sr-ink/85 marker:text-sr-hot">
                {s.points.map((pt) => (
                  <li key={pt.slice(0, 32)}>{pt}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <aside className="mt-14 flex flex-col items-start gap-4 rounded-3xl border border-sr-card-edge bg-sr-card p-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sr-ink">{guide.cta.text}</p>
          <Link href={guide.cta.href} className="pill pill-inverse shrink-0">
            {guide.cta.label}
          </Link>
        </aside>
      </article>
      <section className="shell max-w-5xl pb-24" aria-labelledby="more-guides">
        <h2 id="more-guides" className="mb-6 text-xl font-medium">
          More guides
        </h2>
        <GuideCards exclude={guide.slug} />
      </section>
    </PreScreenShell>
  );
};
