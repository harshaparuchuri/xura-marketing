import localFont from "next/font/local";

import { ChannelSurf } from "@/components/sections/creators/channel-surf";
import { NowPlaying } from "@/components/sections/creators/now-playing";
import { SignOff } from "@/components/sections/creators/sign-off";
import { TvGuide } from "@/components/sections/creators/tv-guide";
import { VhsHero } from "@/components/sections/creators/vhs-hero";

/**
 * Pulse for Creators (`/pulse/creators`) — B2C early-access page for YouTube
 * creators, deliberately unlike the B2B pages (decisions-log: "Creator page stands apart", 2026-12-20): its own "VHS Late
 * Night" look (vhs-* tokens, VT323 + Monoton), no site nav or footer, and the
 * Xura orb/deck prompts hidden (see `isStandalonePage`). The page reads as a
 * late-night broadcast: power on → now playing → channel surf → TV guide →
 * sign-off. Both forms post to the lead sheet with `source: "pulse-creators"`.
 */
const vt323 = localFont({
  src: "../fonts/VT323-regular.woff2",
  variable: "--font-vt323",
  display: "swap",
  weight: "400",
});

const monoton = localFont({
  src: "../fonts/Monoton-regular.woff2",
  variable: "--font-monoton",
  display: "swap",
  weight: "400",
});

export const PulseCreatorsView = () => (
  <div data-standalone-page className={`theme-vhs ${vt323.variable} ${monoton.variable} bg-vhs-void font-vhs-mono text-vhs-text`}>
    <main id="main">
      <VhsHero />
      <NowPlaying />
      <ChannelSurf />
      <TvGuide />
    </main>
    <SignOff />
  </div>
);
