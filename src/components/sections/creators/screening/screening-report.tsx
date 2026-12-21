"use client";

import { useState } from "react";

import { Handle } from "@/components/animation/springs/handle";
import {
  MARK,
  ReportChart,
} from "@/components/sections/creators/screening/report-chart";
import { SectionHead } from "@/components/sections/creators/screening/section-head";
import { NICHE_REPORTS, SAMPLE_VIDEO } from "@/data/pulse-creators";

/**
 * The sample report with a niche switcher (Tech · Gaming · Education ·
 * Lifestyle), so every creator sees a video like theirs: scores, the
 * annotated retention curve, and a card per key moment with what viewers
 * said. Switching niche springs the old report out and the new one in.
 */
const LABEL = {
  drop: "Drop-off",
  spike: "Rewatch spike",
  warn: "Warning",
} as const;

export const ScreeningReport = () => {
  const [active, setActive] = useState(0);
  const report = NICHE_REPORTS[active];

  const onKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      (active + (event.key === "ArrowRight" ? 1 : -1) + NICHE_REPORTS.length) %
      NICHE_REPORTS.length;
    setActive(next);
    document.getElementById(`sr-niche-${NICHE_REPORTS[next].id}`)?.focus();
  };

  return (
    <section
      aria-labelledby="sr-report"
      className="mx-auto w-full max-w-6xl px-6 py-20"
    >
      <SectionHead
        id="sr-report"
        title="Why viewers leave, moment by moment"
        sub="Pick a niche to see a sample report for a video like yours. You choose who watches: niche, age, habits."
      />

      <div
        role="tablist"
        aria-label="Sample niche"
        onKeyDown={onKey}
        className="mb-8 flex flex-wrap gap-2"
      >
        {NICHE_REPORTS.map((n, i) => (
          <button
            key={n.id}
            id={`sr-niche-${n.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="sr-niche-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-[var(--duration-fast)] ease-entrance focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sr-ink ${
              i === active
                ? "border-sr-ink bg-sr-ink text-sr-void"
                : "border-sr-card-edge text-sr-ink hover:border-sr-dim"
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>

      <Handle
        from={{ opacity: 0, y: 16 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 260, friction: 26 }}
      >
        <div
          key={report.id}
          id="sr-niche-panel"
          role="tabpanel"
          aria-labelledby={`sr-niche-${report.id}`}
        >
          <p className="mb-4 text-lg font-medium">
            {report.video.title}{" "}
            <span className="font-sans text-base font-normal text-sr-dim">
              · {report.video.niche} · {report.video.length}
            </span>
          </p>
          <dl className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {report.scores.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-sr-card-edge bg-sr-card p-5"
              >
                <dt className="text-sm text-sr-dim">{s.label}</dt>
                <dd className="mt-1 text-4xl font-light tracking-tight">
                  {s.value}
                  <span className="text-lg text-sr-dim">{s.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
          <ReportChart report={report} />
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {report.moments.map((m) => (
              <li
                key={m.time}
                className="rounded-2xl border border-sr-card-edge bg-sr-card p-6"
              >
                <p
                  className="text-sm font-semibold"
                  style={{ color: MARK[m.kind] }}
                >
                  {m.time} · {LABEL[m.kind]}
                </p>
                <h3 className="mb-2 mt-1.5 text-lg font-medium">{m.title}</h3>
                <p className="text-sr-dim">{m.body}</p>
                <ul
                  className="mt-4 flex flex-col gap-2"
                  aria-label="What viewers said"
                >
                  {m.quotes.map((q) => (
                    <li
                      key={q}
                      className="rounded-xl bg-sr-void px-3 py-2 text-sm text-sr-ink"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Handle>
      <p className="mt-4 text-sm text-sr-dim">{SAMPLE_VIDEO.note}</p>
    </section>
  );
};
