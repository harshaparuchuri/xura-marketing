import { Inview } from "@/components/animation/springs/in-view";
import { CREATORS_GUIDE } from "@/data/pulse-creators";

/** "TV guide" — how a prescreen works, laid out as late-night listings. */
export const TvGuide = () => (
  <section
    aria-labelledby="creators-guide"
    className="mx-auto w-full max-w-5xl px-6 py-24"
  >
    <h2
      id="creators-guide"
      className="font-vhs-mono text-4xl uppercase text-vhs-label"
    >
      {CREATORS_GUIDE.heading}
    </h2>
    <p className="mb-8 font-vhs-mono text-2xl text-vhs-dim">
      {CREATORS_GUIDE.sub}
    </p>
    <ol className="border-t-2 border-vhs-osd">
      {CREATORS_GUIDE.listings.map((item, i) => (
        <Inview
          key={item.title}
          tag="li"
          mode="once"
          delayIn={i * 90}
          from={{ opacity: 0, x: -16 }}
          to={{ opacity: 1, x: 0 }}
          config={{ tension: 180, friction: 26 }}
          className="grid gap-1 border-b-2 border-vhs-bezel-edge py-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
        >
          <span className="font-vhs-mono text-2xl text-vhs-osd vhs-text-osd">
            {item.time}
          </span>
          <div>
            <h3 className="font-vhs-mono text-3xl uppercase text-vhs-text">
              {item.title}
            </h3>
            <p className="font-vhs-mono text-2xl text-vhs-dim">{item.body}</p>
          </div>
        </Inview>
      ))}
    </ol>
  </section>
);
