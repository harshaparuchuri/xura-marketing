import { SectionHead } from "@/components/sections/creators/screening/section-head";
import { FAQ } from "@/data/pulse-creators";

/** FAQ as native <details>, plus FAQPage JSON-LD for search. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const ScreeningFaq = () => (
  <section
    aria-labelledby="sr-faq"
    className="mx-auto w-full max-w-3xl px-6 py-20"
  >
    <SectionHead id="sr-faq" title="Questions creators ask" align="center" />
    <div className="flex flex-col">
      {FAQ.map((f) => (
        <details key={f.q} className="group border-t border-sr-card-edge py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
            {f.q}
            <span
              aria-hidden="true"
              className="text-sr-hot transition-transform duration-[var(--duration-fast)] ease-entrance group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-sr-dim">{f.a}</p>
        </details>
      ))}
    </div>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  </section>
);
