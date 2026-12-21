import { Inview } from "@/components/animation/springs/in-view";
import { CreatorWaitlistForm } from "@/components/sections/creators/creator-waitlist-form";
import { CREATORS_SIGN_OFF } from "@/data/pulse-creators";

/**
 * "Sign-off" — the end-of-broadcast test card (colour bars) with the second
 * waitlist form and the "made by Xura" footnote.
 */
const BARS = [
  "bg-vhs-bar-white",
  "bg-vhs-bar-yellow",
  "bg-vhs-bar-cyan",
  "bg-vhs-bar-green",
  "bg-vhs-bar-magenta",
  "bg-vhs-bar-red",
  "bg-vhs-bar-blue",
];

export const SignOff = () => (
  <footer aria-labelledby="creators-sign-off">
    <div className="vhs-scanlines flex h-24 sm:h-36" aria-hidden="true">
      {BARS.map((bar) => (
        <span key={bar} className={`flex-1 ${bar}`} />
      ))}
    </div>
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">
      <Inview
        tag="h2"
        mode="once"
        from={{ opacity: 0, y: 14 }}
        to={{ opacity: 1, y: 0 }}
        config={{ tension: 180, friction: 27 }}
        id="creators-sign-off"
        className="font-vhs-mono text-5xl uppercase text-vhs-neon"
      >
        {CREATORS_SIGN_OFF.heading}
      </Inview>
      <p className="font-vhs-mono text-2xl text-vhs-text">{CREATORS_SIGN_OFF.sub}</p>
      <div className="w-full max-w-xl">
        <CreatorWaitlistForm placement="sign-off" />
      </div>
      <p className="font-vhs-mono text-xl text-vhs-dim">{CREATORS_SIGN_OFF.footnote}</p>
    </div>
  </footer>
);
