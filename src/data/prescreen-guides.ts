/**
 * Pre-Screen guides (`/prescreen/guides/[slug]`): short, practical answers to
 * the questions creators search for, each ending on the free pre-screen or the
 * thumbnail tester. Plain advice first; no invented statistics (numbers in the
 * examples are labelled as examples). Owner 2026-12-21: SEO for creators.
 */

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list after the paragraphs. */
  points?: string[];
};

export type Guide = {
  slug: string;
  /** <title> (pageMetadata appends " | Xura AI"). */
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: GuideSection[];
  /** Closing call to action. */
  cta: { text: string; label: string; href: string };
};

export const PRESCREEN_GUIDES_INDEX = {
  title: "YouTube guides for creators: retention and thumbnails",
  description:
    "Short, practical guides for YouTube creators: why viewers leave, how to test a video before you post and how to A/B test thumbnails.",
  h1: "Guides for creators",
  intro:
    "Short answers to the questions every creator asks about retention, hooks and thumbnails.",
} as const;

export const PRESCREEN_GUIDES: Guide[] = [
  {
    slug: "why-viewers-leave-youtube-videos",
    title: "Why viewers leave your YouTube video",
    description:
      "YouTube Studio shows where viewers drop off, not why. The usual reasons for each drop, and how to find the real one before your next upload.",
    h1: "Why viewers leave your YouTube video (and how to find out)",
    intro:
      "Your retention graph tells you where people left. It never tells you why. Most drop-offs come from a handful of causes, and once you can name the cause, the fix is usually small.",
    sections: [
      {
        heading: "Read the shape of your retention graph",
        paragraphs: [
          "Open YouTube Studio, go to Analytics, then Engagement, and look at audience retention for one video. Don't look at the average; look at the shape.",
        ],
        points: [
          "A steep fall in the first 30 seconds: the opening didn't match what the title and thumbnail promised.",
          "A cliff in the middle: something specific made people leave at that moment.",
          "A bump upwards: people rewound to watch something again. That's your best moment.",
          "A slow, steady slide: pacing. Nothing is wrong, but nothing pulls people forward either.",
          "A drop near the end: viewers thought the video was over.",
        ],
      },
      {
        heading: "The common causes behind each drop",
        paragraphs: [
          "A long intro is the most common one: backstory, channel news or a sponsor read before the thing people came for. Viewers who clicked for the camera test leave while you explain why you bought the phones.",
          "A promise you delay: if the title asks a question, every minute you don't answer it costs viewers. Tease the answer early, even if you reveal it later.",
          'A false ending: lines like "so that\'s my top pick" sound like goodbye. Anything after them, including a giveaway, plays to a smaller room.',
          "Content for a different viewer: a section that suits only part of your audience (a skincare segment in a routine video, a formula in a finance video) loses everyone else at once.",
        ],
      },
      {
        heading: "Find the why before you post",
        paragraphs: [
          "Analytics only arrive after a video is live, when the early hours that shape its reach have already passed. You can get the same signal earlier: show the cut to people who match your audience, watch where they lose interest and ask them why.",
          "Friends are kind and rarely your audience. A test audience matched to your niche is better. That's what Pre-Screen does: 200 AI viewers watch your video, react second by second and tell you where they'd leave and why.",
        ],
      },
    ],
    cta: {
      text: "Pre-screen a video you've already posted and check our curve against your own YouTube Studio.",
      label: "Pre-screen my video",
      href: "/prescreen#screening-cta",
    },
  },
  {
    slug: "test-youtube-video-before-posting",
    title: "How to test a YouTube video before you post it",
    description:
      "Four ways to get honest feedback on a YouTube video before it goes live, from unlisted links to a test audience, and what each one tells you.",
    h1: "How to test a YouTube video before you post it",
    intro:
      "The first day decides how far a video travels, so the cheapest time to fix it is before it's public. Here are the ways creators test a cut, and what each one can and can't tell you.",
    sections: [
      {
        heading: "1. Watch it cold, a day later",
        paragraphs: [
          "Leave the cut overnight and watch it on your phone, the way most viewers will. Every time you'd reach for the skip button, note the timestamp. It's free and catches slow intros and repeated points, but you already know the ending, so you can't judge suspense.",
        ],
      },
      {
        heading: "2. Send an unlisted link to a few people",
        paragraphs: [
          'Upload the video as unlisted and send it to three to five people who watch videos like yours. Ask one question: "Where did you get bored?" Friends tend to be polite, so ask for timestamps, not opinions.',
        ],
      },
      {
        heading: "3. Test the thumbnail and title separately",
        paragraphs: [
          "A great video with the wrong packaging never gets watched. Put your thumbnail options next to other videos from your niche and see which one you'd click. YouTube's own Test & Compare works only after you publish; the free thumbnail tester shows you the feed before that.",
        ],
      },
      {
        heading: "4. Use a test audience matched to your niche",
        paragraphs: [
          "To find drop-offs reliably you need more than five viewers, and they need to be your viewers. Pre-Screen screens your cut with 200 AI viewers matched to your niche (or to the viewer you describe) and gives you the retention curve, the moments they rewind, a thumbnail winner and fixes ranked by how many viewers each keeps.",
        ],
        points: [
          "Start with a video you've already posted, so you can check the report against your real analytics.",
          "Then send your next cut unlisted, before it goes live.",
        ],
      },
    ],
    cta: {
      text: "Try it on one video. The first pre-screen is free while the free places last, and the report comes within 12 hours.",
      label: "Pre-screen my video",
      href: "/prescreen#screening-cta",
    },
  },
  {
    slug: "ab-test-youtube-thumbnails",
    title: "How to A/B test YouTube thumbnails",
    description:
      "How to compare YouTube thumbnails: what to change between versions, how to read click-through rate, and how to test before your video is live.",
    h1: "How to A/B test YouTube thumbnails",
    intro:
      "Click-through rate decides whether anyone sees your video at all. Testing two thumbnails tells you which one earns the click, as long as you change the right thing and read the result the right way.",
    sections: [
      {
        heading: "Change one idea, not ten details",
        paragraphs: [
          "Two thumbnails that differ in font colour teach you nothing. Two that tell different stories teach you a lot: the product versus your face, a price tag versus a question, a before-and-after versus a single shot.",
        ],
        points: [
          "Make the main subject readable at phone size.",
          "Keep the text to three or four words, and don't repeat the title.",
          "Show the payoff the video delivers, not just a reaction to it.",
        ],
      },
      {
        heading: "Read click-through rate by audience, not just overall",
        paragraphs: [
          "A thumbnail can win overall and still lose the viewers you care about. A price tag might pull in casual browsers while your core audience prefers the product shot. When you compare, look at who clicked as well as how many.",
          "Also check what happens after the click: a thumbnail that wins clicks but loses viewers in the first 30 seconds over-promised.",
        ],
      },
      {
        heading: "Test after posting, and before",
        paragraphs: [
          "YouTube's Test & Compare runs your thumbnails against each other once the video is live. That's useful, but the first hours already ran on whichever thumbnail you picked.",
          "Before you post, see your options in a feed next to other videos with the free thumbnail tester. When you want to know which one your audience would actually click, Pre-Screen shows each thumbnail to 200 AI viewers in a feed with other videos from your niche and reports click-through by segment.",
        ],
      },
    ],
    cta: {
      text: "See your two thumbnails in a YouTube feed, side by side. It runs in your browser; nothing is uploaded.",
      label: "Open the thumbnail tester",
      href: "/prescreen/thumbnail-tester",
    },
  },
];

export const getGuide = (slug: string) =>
  PRESCREEN_GUIDES.find((g) => g.slug === slug);
