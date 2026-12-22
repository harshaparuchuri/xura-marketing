import Image from "next/image";

import { Inview } from "@/components/animation/springs/in-view";
import { PulseLivePreview } from "@/components/graphics/pulse-preview";
import { SectionHead } from "@/components/sections/creators/screening/section-head";
import { CREATORS_MEDIA, PULSE_PRODUCT } from "@/data/pulse-creators";

/**
 * "Watch a screening run": the real Pulse product's live-run screen (the coded
 * replica from /pulse, `graphics/pulse-preview.tsx`), fed the sample video.
 * The report replica was dropped (creator review 2026-12-21): it repeated the
 * sample report and read as a work dashboard.
 */

const Stage = () => (
  <div className="relative mx-auto mt-4 aspect-[16/9] max-w-[24rem] overflow-hidden rounded-lg">
    <Image
      src={CREATORS_MEDIA.screen.poster}
      alt=""
      fill
      sizes="384px"
      className="object-cover"
    />
    <span className="absolute inset-x-0 bottom-0 h-1 bg-background/30">
      <span className="block h-full w-[38%] bg-pulse-no" />
    </span>
  </div>
);

export const ScreeningProduct = () => (
  <section
    aria-labelledby="sr-product"
    className="mx-auto w-full max-w-6xl px-6 py-20"
  >
    <SectionHead
      id="sr-product"
      title={PULSE_PRODUCT.heading}
      sub={PULSE_PRODUCT.sub}
    />
    <Inview
      tag="div"
      mode="once"
      from={{ opacity: 0, y: 24 }}
      to={{ opacity: 1, y: 0 }}
      config={{ tension: 170, friction: 26 }}
      className="mx-auto max-w-4xl"
    >
      <PulseLivePreview
        {...PULSE_PRODUCT.live}
        stage={<Stage />}
        className="ring-1 ring-sr-card-edge"
      />
    </Inview>
    <p className="mt-4 text-sm text-sr-dim">{PULSE_PRODUCT.note}</p>
  </section>
);
