import type { ReactNode } from "react";

import { Reveal, SectionHead } from "@/components/sections/home/reveal";

/**
 * DevicesSection — one product screen at laptop size beside its phone view,
 * with captions and up to four short points below (ADR 2026-12-01). Callers
 * pass `ScreenFit`-wrapped screens from `graphics/screen-kit.tsx`.
 */
export const DevicesSection = ({
  id,
  label,
  heading,
  lead,
  points,
  desktop,
  phone,
  captions = ["On a laptop", "On a phone"],
}: {
  id: string;
  label: string;
  heading: string;
  lead?: string;
  points?: readonly { title: string; body: string }[];
  desktop: ReactNode;
  phone: ReactNode;
  captions?: readonly [string, string];
}) => (
  <section
    aria-labelledby={id}
    className="relative isolate overflow-hidden border-y border-line bg-line-soft py-24 md:py-32"
  >
    <div className="shell">
      <SectionHead id={id} label={label} heading={heading} lead={lead} center />
      <div className="mt-14 grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] [&>*]:min-w-0">
        <Reveal tag="figure">
          {desktop}
          <figcaption className="mt-4 text-center text-sm text-muted">
            {captions[0]}
          </figcaption>
        </Reveal>
        <Reveal
          tag="figure"
          delay={80}
          className="mx-auto w-full max-w-[18rem]"
        >
          {phone}
          <figcaption className="mt-4 text-center text-sm text-muted">
            {captions[1]}
          </figcaption>
        </Reveal>
      </div>
      {points?.length ? (
        <ul className="mx-auto mt-14 grid max-w-[48rem] gap-6 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal
              key={p.title}
              tag="li"
              delay={i * 40}
              className="border-t border-line pt-5"
            >
              <h3 className="text-base font-medium">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ul>
      ) : null}
    </div>
  </section>
);
