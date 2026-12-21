import Image from "next/image";

import { CREATORS_MEDIA } from "@/data/pulse-creators";

/**
 * The sample video's two thumbnails, styled like real YouTube thumbnails on
 * Pexels photos. Decorative (`aria-hidden`): captions beside them say what
 * each shows. Text sizes use `cqw`, so they scale with the thumbnail.
 * A: the phones, a "₹15K" tag, "BEATS ₹40K?". B: the presenter, "I TESTED 5 PHONES".
 */
const frame =
  "relative isolate aspect-video overflow-hidden rounded-xl bg-sr-void [container-type:inline-size]";
const big =
  "font-sr-display font-black uppercase leading-display text-sr-ink [text-shadow:0_0.12em_0_var(--sr-void)]";

export const ThumbA = ({ className = "" }: { className?: string }) => (
  <div className={`${frame} ${className}`} aria-hidden="true">
    <Image
      src={CREATORS_MEDIA.phones.src}
      alt=""
      fill
      sizes="(min-width: 1024px) 400px, 50vw"
      className="object-cover object-[60%_45%]"
    />
    <span className="absolute inset-0 bg-gradient-to-r from-sr-void/85 via-sr-void/30 to-transparent" />
    <span className="absolute left-[5%] top-[8%] rounded-md bg-sr-hot px-[3%] py-[1%] font-sr-display text-[clamp(0.45rem,4.5cqw,2rem)] font-black text-sr-void">
      ₹15K
    </span>
    <span
      className={`absolute bottom-[8%] left-[5%] max-w-[60%] text-[clamp(0.6rem,8cqw,3.4rem)] ${big}`}
    >
      Beats <span className="text-sr-good">₹40K?</span>
    </span>
  </div>
);

export const ThumbB = ({ className = "" }: { className?: string }) => (
  <div className={`${frame} ${className}`} aria-hidden="true">
    <Image
      src={CREATORS_MEDIA.presenter.src}
      alt=""
      fill
      sizes="(min-width: 1024px) 400px, 50vw"
      className="object-cover object-[75%_30%]"
    />
    <span className="absolute inset-0 bg-gradient-to-r from-sr-seat via-sr-seat/40 to-transparent" />
    <span
      className={`absolute left-[5%] top-1/2 max-w-[50%] -translate-y-1/2 text-[clamp(0.6rem,8cqw,3.4rem)] ${big}`}
    >
      I tested 5 phones
    </span>
  </div>
);
