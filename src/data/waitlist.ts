/**
 * Copy for `/waitlist`, the page people land on after the Prescreen sign-up.
 * `report`: they took a free-report slot. `batch`: the free reports were gone.
 * `unknown`: no sign-up in this tab (a direct visit), so nothing is promised.
 */
export type WaitlistKind = "report" | "batch" | "unknown";

type Step = { title: string; body: string };

export const WAITLIST = {
  h1: "You’re on the list.",
  videoLabel: "Your video",
  stepsLabel: "What happens next",
  again: { label: "Back to Prescreen", href: "/prescreen" },
} as const;

const CHECK: Step = {
  title: "Fix it, or check us",
  body: "Not posted yet? Fix the drop-offs first. Already live? Hold the report up to YouTube Studio.",
};

export const WAITLIST_COPY: Record<
  WaitlistKind,
  { sub: string; steps: [Step, Step, Step] }
> = {
  report: {
    sub: "We’ve got your video. Your report will be in your inbox within 12 hours.",
    steps: [
      {
        title: "200 AI viewers watch it",
        body: "They’re matched to the audience you described, or to your channel if you left that blank.",
      },
      {
        title: "Your report arrives by email",
        body: "Within 12 hours. If you don’t see it, check spam or promotions.",
      },
      CHECK,
    ],
  },
  batch: {
    sub: "The free reports are taken for now, so your video is in line for the next batch.",
    steps: [
      {
        title: "We save your place",
        body: "There’s nothing more to do. We have your video and your email.",
      },
      {
        title: "We email you when the next batch opens",
        body: "If you don’t see it, check spam or promotions.",
      },
      CHECK,
    ],
  },
  unknown: {
    sub: "If you’ve sent us a video, we’ll be in touch by email.",
    steps: [
      {
        title: "200 AI viewers watch your video",
        body: "They’re matched to the audience you described, or to your channel if you left that blank.",
      },
      {
        title: "We email you",
        body: "If you don’t see anything from us, check spam or promotions.",
      },
      CHECK,
    ],
  },
};
