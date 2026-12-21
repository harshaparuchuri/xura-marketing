import { Inview } from "@/components/animation/springs/in-view";
import { SectionHead } from "@/components/sections/creators/screening/section-head";
import { FIX_LIST, RESCREEN } from "@/data/pulse-creators";

/** The fix list: ranked edits with the gain a re-screen estimates for each, ending on the before/after win. */
export const ScreeningFixes = () => (
  <section
    aria-labelledby="sr-fixes"
    className="mx-auto w-full max-w-6xl px-6 py-20"
  >
    <SectionHead id="sr-fixes" title={FIX_LIST.heading} sub={FIX_LIST.sub} />
    <ol className="flex flex-col">
      {FIX_LIST.fixes.map((f, i) => (
        <Inview
          key={f.title}
          tag="li"
          mode="once"
          delayIn={i * 80}
          from={{ opacity: 0, x: -16 }}
          to={{ opacity: 1, x: 0 }}
          config={{ tension: 180, friction: 26 }}
          className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-sr-card-edge py-5 sm:grid-cols-[2.5rem_1fr_12rem] sm:items-center"
        >
          <span className="font-mono text-xs text-sr-dim">0{i + 1}</span>
          <div>
            <h3 className="text-lg font-medium">{f.title}</h3>
            <p className="text-sr-dim">{f.detail}</p>
          </div>
          <p className="col-start-2 sm:col-start-3 sm:text-right">
            <span className="text-2xl font-light tracking-tight text-sr-good">
              {f.impact}
            </span>
            <span className="block text-sm text-sr-dim">{f.metric}</span>
          </p>
        </Inview>
      ))}
    </ol>
    <Inview
      tag="div"
      mode="once"
      from={{ opacity: 0, y: 16 }}
      to={{ opacity: 1, y: 0 }}
      config={{ tension: 170, friction: 26 }}
      className="mt-8 flex flex-col gap-4 rounded-2xl bg-sr-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
    >
      <p className="max-w-sm text-lg">{RESCREEN.line}</p>
      <p className="flex items-baseline gap-4 font-light tracking-tight">
        <span className="text-[clamp(2rem,5vw,3.5rem)] text-sr-dim">
          {RESCREEN.before.value}
        </span>
        <span aria-hidden="true" className="text-2xl text-sr-dim">
          →
        </span>
        <span className="text-[clamp(2rem,5vw,3.5rem)] text-sr-good">
          {RESCREEN.after.value}
        </span>
        <span className="font-sans text-sm font-normal text-sr-dim">
          {RESCREEN.metric}
        </span>
      </p>
    </Inview>
  </section>
);
