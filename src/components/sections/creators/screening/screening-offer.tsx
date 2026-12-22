import { Inview } from "@/components/animation/springs/in-view";
import { MARK } from "@/components/sections/creators/screening/report-chart";
import { SectionHead } from "@/components/sections/creators/screening/section-head";
import {
  CREATORS_NOW_PLAYING,
  REPORT_MOMENTS,
  SCREENING_OFFER,
} from "@/data/pulse-creators";

/**
 * "Check us against your own analytics" (owner 2026-12-21): heading and steps
 * in the left column, the inbox and comparison cards on the right (owner: keep
 * the section short), the free-report
 * offer explained in three steps, with what lands in the inbox and how the
 * report lines up with YouTube Studio. Both graphics use sample numbers and
 * say so; swap `check.actualRetention` for a real backtest when there is one.
 */
const W = 1000;
const H = 200;
const y = (r: number) => H - 8 - ((r - 0.4) * (H - 24)) / 0.6;
const path = (r: readonly number[]) =>
  r
    .map((v, i) => `${i ? "L" : "M"}${(i / (r.length - 1)) * W} ${y(v)}`)
    .join(" ");

const rise = {
  from: { opacity: 0, y: 20 },
  to: { opacity: 1, y: 0 },
  config: { tension: 170, friction: 26 },
};

const InboxCard = () => {
  const { email } = SCREENING_OFFER;
  return (
    <figure className="rounded-2xl border border-sr-card-edge bg-sr-card p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-sr-void text-sr-ink">
          <span
            aria-hidden="true"
            className="text-[0.6875rem] font-black tracking-[-0.04em]"
          >
            pre
          </span>
        </span>
        <p className="flex flex-col text-sm leading-tight">
          <span className="font-semibold">{email.from}</span>
          <span className="text-sr-dim">to you · within 12 hours</span>
        </p>
      </div>
      <p className="mt-4 font-medium">{email.subject}</p>
      <p className="mt-1 text-sm text-sr-dim">{email.intro}</p>
      <ul className="mt-4 flex flex-col gap-2">
        {REPORT_MOMENTS.map((m) => (
          <li
            key={m.time}
            className="flex items-center gap-3 rounded-xl bg-sr-void px-3 py-2.5 text-sm"
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full"
              style={{ background: MARK[m.kind] }}
            />
            <span
              className="w-10 shrink-0 font-semibold tabular-nums"
              style={{ color: MARK[m.kind] }}
            >
              {m.time}
            </span>
            <span>{m.title}</span>
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="pill pill-inverse mt-5 inline-flex">
        {email.cta}
      </span>
      <figcaption className="sr-only">
        Sample of the report email: the three biggest moments of the sample
        video.
      </figcaption>
    </figure>
  );
};

const CheckCard = () => {
  const { check } = SCREENING_OFFER;
  return (
    <figure className="rounded-2xl border border-sr-card-edge bg-sr-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">{check.title}</p>
        <p className="flex gap-4 text-xs text-sr-dim">
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-0.5 w-4 rounded-full bg-sr-hot"
            />
            {check.predicted}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-0.5 w-4 rounded-full bg-sr-ink"
            />
            {check.actual}
          </span>
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 h-auto w-full"
        role="img"
        aria-label="Illustration: the Pre-Screen retention curve and a YouTube Studio retention curve for the sample video follow each other closely, both ending in the mid-50s percent."
      >
        {[1, 0.7, 0.4].map((r) => (
          <line
            key={r}
            x1={0}
            x2={W}
            y1={y(r)}
            y2={y(r)}
            stroke="var(--sr-card-edge)"
          />
        ))}
        <path
          d={path(check.actualRetention)}
          fill="none"
          stroke="var(--sr-ink)"
          strokeWidth={2}
          strokeDasharray="6 5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={path(CREATORS_NOW_PLAYING.retention)}
          fill="none"
          stroke="var(--sr-hot)"
          strokeWidth={3}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <figcaption className="mt-3 text-xs text-sr-dim">{check.note}</figcaption>
    </figure>
  );
};

export const ScreeningOffer = () => (
  <section
    aria-labelledby="sr-offer"
    className="mx-auto w-full max-w-6xl px-6 py-20"
  >
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <div>
        <SectionHead
          id="sr-offer"
          title={SCREENING_OFFER.heading}
          sub={SCREENING_OFFER.sub}
        />
        <ol className="flex flex-col">
          {SCREENING_OFFER.steps.map((s, i) => (
            <Inview
              key={s.title}
              tag="li"
              mode="once"
              delayIn={i * 90}
              {...rise}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-sr-card-edge py-5"
            >
              <span className="font-mono text-xs text-sr-dim">0{i + 1}</span>
              <div>
                <h3 className="text-lg font-medium">{s.title}</h3>
                <p className="text-sr-dim">{s.body}</p>
              </div>
            </Inview>
          ))}
        </ol>
      </div>
      <div className="flex flex-col gap-5">
        <Inview tag="div" mode="once" {...rise}>
          <InboxCard />
        </Inview>
        <Inview tag="div" mode="once" delayIn={120} {...rise}>
          <CheckCard />
        </Inview>
      </div>
    </div>
  </section>
);
