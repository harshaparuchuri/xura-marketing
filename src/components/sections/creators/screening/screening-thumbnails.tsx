import { Inview } from "@/components/animation/springs/in-view";
import {
  ThumbA,
  ThumbB,
} from "@/components/sections/creators/screening/art/thumbnails";
import { SectionHead } from "@/components/sections/creators/screening/section-head";
import { THUMBNAIL_DUEL } from "@/data/pulse-creators";

/**
 * Thumbnail duel on a full-width lit band: the two thumbnails as they'd
 * appear in the feed, overall click-through, then click-through by segment.
 */
const MAX = 14;
const THUMBS = [ThumbA, ThumbB];

export const ScreeningThumbnails = () => (
  <section aria-labelledby="sr-thumbs" className="bg-sr-card">
    <div className="mx-auto w-full max-w-6xl px-6 py-20">
      <SectionHead
        id="sr-thumbs"
        title={THUMBNAIL_DUEL.heading}
        sub={THUMBNAIL_DUEL.sub}
      />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {THUMBNAIL_DUEL.options.map((o, i) => {
            const Thumb = THUMBS[i];
            const win = i === 0;
            return (
              <figure key={o.id} className="flex flex-col gap-3">
                <div
                  className={`rounded-2xl p-1 ${win ? "bg-sr-good" : "bg-sr-card-edge"}`}
                >
                  <Thumb />
                </div>
                <figcaption>
                  <p className="text-sm font-semibold text-sr-dim">
                    {o.id} · {o.caption}
                  </p>
                  <p
                    className={`text-[clamp(1.75rem,4vw,3rem)] font-light tracking-tight leading-display ${win ? "text-sr-good" : "text-sr-dim"}`}
                  >
                    {o.ctr}%
                  </p>
                  <p className="text-sm text-sr-dim">
                    CTR (click-through rate){win ? " · winner" : ""}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div>
          <h3 className="mb-5 text-lg font-medium">CTR by audience segment</h3>
          <ul className="flex flex-col gap-5">
            {THUMBNAIL_DUEL.segments.map((s) => (
              <li key={s.name}>
                <p className="mb-1.5 text-sm text-sr-dim">{s.name}</p>
                {[
                  { id: "A", v: s.a, bar: "bg-sr-good" },
                  { id: "B", v: s.b, bar: "bg-sr-steel" },
                ].map((row) => (
                  <div
                    key={row.id}
                    className="mb-1 grid grid-cols-[1.25rem_1fr_3rem] items-center gap-2 text-sm"
                  >
                    <span className="font-bold">{row.id}</span>
                    <Inview
                      tag="span"
                      mode="once"
                      from={{ scaleX: 0 }}
                      to={{ scaleX: row.v / MAX }}
                      config={{ tension: 120, friction: 22 }}
                      className="block h-2.5 overflow-hidden rounded-full bg-sr-void"
                      innerTag="span"
                      innerClassName={`block h-full w-full origin-left rounded-full ${row.bar}`}
                    />
                    <span className="text-right tabular-nums">{row.v}%</span>
                  </div>
                ))}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-sr-card-edge pt-4 text-lg text-sr-ink">
            {THUMBNAIL_DUEL.verdict}
          </p>
        </div>
      </div>
    </div>
  </section>
);
