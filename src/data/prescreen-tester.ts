import { CREATORS_MEDIA } from "@/data/pulse-creators";

/**
 * Free thumbnail tester (`/prescreen/thumbnail-tester`, owner 2026-12-21: SEO
 * for creators). Copy, defaults and the neighbouring videos in the mock feed.
 * The neighbours are made-up sample videos (stock photos), labelled as such.
 */
export const TESTER = {
  title: "Free YouTube thumbnail tester: preview before you post",
  description:
    "Free YouTube thumbnail tester: see two thumbnails side by side or in a mock home feed, on desktop and phone, before you post. Runs in your browser.",
  h1: "Free YouTube thumbnail tester",
  intro:
    "Drop in two thumbnails and see how each one looks next to other videos, on desktop and on a phone. It runs in your browser; nothing is uploaded.",
  slotLabel: { A: "Thumbnail A", B: "Thumbnail B" },
  pick: "Choose an image",
  replace: "Replace",
  titleLabel: "Title",
  defaultTitle: {
    A: "I tested 5 phones under ₹20,000",
    B: "I tested 5 phones under ₹20,000",
  },
  channelLabel: "Channel name",
  defaultChannel: "Your channel",
  views: {
    side: "Side by side",
    desktop: "Home feed",
    phone: "Phone",
  },
  showing: "In the feed:",
  theme: { dark: "Dark", light: "Light" },
  empty: "Your thumbnail",
  privacy: "Images stay on your device. Nothing is uploaded or saved.",
  sampleNote: "Other videos in the feed are made-up samples.",
  cta: {
    heading: "Which one would your audience click?",
    body: "Seeing them in a feed tells you which one stands out. Pre-Screen shows both thumbnails to 200 AI viewers matched to your niche and tells you which one they click, by audience segment.",
    label: "Pre-screen my video",
    href: "/prescreen#screening-cta",
  },
  how: {
    heading: "What to look for",
    points: [
      "Can you read the main subject at phone size, without squinting?",
      "Does it stand out from the videos around it, or blend in?",
      "Does the text add something the title doesn't already say?",
      "Does it show the payoff the video delivers?",
    ],
    guideText: "More on choosing between two thumbnails:",
    guideLabel: "How to A/B test YouTube thumbnails",
    guideHref: "/prescreen/guides/ab-test-youtube-thumbnails",
  },
} as const;

export type FeedVideo = {
  title: string;
  channel: string;
  meta: string;
  duration: string;
  src: string;
};

/** Made-up neighbours for the mock feed. */
export const FEED_NEIGHBOURS: FeedVideo[] = [
  {
    title: "Best camera phone under ₹25K? Night test",
    channel: "Sample Tech",
    meta: "48K views · 2 days ago",
    duration: "11:32",
    src: CREATORS_MEDIA.phones.src,
  },
  {
    title: "My honest review after 30 days",
    channel: "Sample Reviews",
    meta: "120K views · 1 week ago",
    duration: "9:05",
    src: CREATORS_MEDIA.presenter.src,
  },
  {
    title: "Unboxing the phone everyone is buying",
    channel: "Sample Unbox",
    meta: "9.4K views · 5 hours ago",
    duration: "7:48",
    src: CREATORS_MEDIA.screen.poster,
  },
  {
    title: "Don't buy a phone before watching this",
    channel: "Sample Gadgets",
    meta: "310K views · 3 weeks ago",
    duration: "14:20",
    src: CREATORS_MEDIA.phones.src,
  },
  {
    title: "Budget phones ranked, worst to best",
    channel: "Sample Tech",
    meta: "77K views · 4 days ago",
    duration: "16:02",
    src: CREATORS_MEDIA.presenter.src,
  },
];
