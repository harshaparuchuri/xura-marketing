"use client";

import { useState } from "react";

import { Handle } from "@/components/animation/springs/handle";
import { CrtFrame } from "@/components/sections/creators/crt-frame";
import { CREATORS_CHANNELS } from "@/data/pulse-creators";

/**
 * "Channel surf" — the sample report as TV channels. The buttons are a
 * tablist; changing channel springs the old picture out and the new one in
 * (`Handle`), like a set flicking between stations.
 */
export const ChannelSurf = () => {
  const [active, setActive] = useState(0);
  const channel = CREATORS_CHANNELS[active];

  const onKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (active + step + CREATORS_CHANNELS.length) % CREATORS_CHANNELS.length;
    setActive(next);
    document.getElementById(`creators-tab-${CREATORS_CHANNELS[next].id}`)?.focus();
  };

  return (
    <section aria-labelledby="creators-report" className="mx-auto w-full max-w-5xl px-6 py-24">
      <h2 id="creators-report" className="font-vhs-mono text-4xl uppercase text-vhs-label">
        Channel surf your report
      </h2>
      <p className="mb-8 font-vhs-mono text-2xl text-vhs-dim">Sample report. Flip through the channels.</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_16rem]">
        <CrtFrame fluid>
          <Handle
            from={{ opacity: 0, scaleY: 0.02 }}
            to={{ opacity: 1, scaleY: 1 }}
            config={{ tension: 420, friction: 30 }}
            className="sm:absolute sm:inset-0"
          >
            <div
              key={channel.id}
              role="tabpanel"
              id={`creators-panel-${channel.id}`}
              aria-labelledby={`creators-tab-${channel.id}`}
              className="flex h-full flex-col justify-center gap-2 p-8 sm:p-12"
            >
              <p className="font-vhs-mono text-2xl text-vhs-osd vhs-text-osd">
                {channel.number} · {channel.label.toUpperCase()}
              </p>
              <p className="font-vhs-mono text-[clamp(2.5rem,7vw,5.5rem)] leading-display text-vhs-label">
                {channel.value}
              </p>
              <p className="max-w-xl font-vhs-mono text-2xl text-vhs-text">{channel.body}</p>
            </div>
          </Handle>
        </CrtFrame>

        <div role="tablist" aria-label="Report channels" onKeyDown={onKey} className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          {CREATORS_CHANNELS.map((c, i) => {
            const selected = i === active;
            return (
              <button
                key={c.id}
                id={`creators-tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`creators-panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`rounded-lg border-2 px-4 py-3 text-left font-vhs-mono text-2xl transition-colors duration-[var(--duration-fast)] ease-entrance focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vhs-osd ${
                  selected
                    ? "border-vhs-osd bg-vhs-panel text-vhs-osd shadow-vhs-osd"
                    : "border-vhs-bezel-edge text-vhs-dim hover:border-vhs-chroma hover:text-vhs-text"
                }`}
              >
                {c.number} <span className="block text-xl">{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
