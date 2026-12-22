/**
 * Pulse for Creators — copy for the B2C waitlist page (`/pulse/creators`).
 * "VHS Late Night" direction (moodboard D, owner 2026-12-20): the page is a
 * late-night TV broadcast — power on, now playing, channel surf, TV guide,
 * sign-off. Sample numbers are illustrative and labelled as a sample report.
 */

export const CREATORS_SOURCE = "pulse-creators";

export const CREATORS_HERO = {
  osdLeft: "REC  SP",
  osdRight: "CH 03 ▸ 00:42:07",
  kicker: "Pulse for creators · early access",
  h1: "Prescreen",
  /** Read by screen readers and search in place of the neon wordmark. */
  h1Label: "Prescreen your YouTube videos with a synthetic audience",
  sub: "Your video, rewound and replayed by 200 synthetic viewers before it airs. See where they lean in, where they bail and which thumbnail they click.",
} as const;

export const CREATORS_NOW_PLAYING = {
  heading: "Now playing: your next upload",
  file: "your_video_final_v7.mp4",
  durationSec: 504,
  viewers: 200,
  /** Share of viewers still watching at each tenth of the video (sample). */
  retention: [1, 0.95, 0.72, 0.68, 0.7, 0.67, 0.65, 0.63, 0.62, 0.61, 0.57],
} as const;

/** Share of viewers still watching at progress p (0–1), sampled linearly. */
export function retentionAt(p: number): number {
  return curveAt(CREATORS_NOW_PLAYING.retention, p);
}

export type Channel = {
  id: string;
  number: string;
  label: string;
  value: string;
  body: string;
};

export const CREATORS_CHANNELS: Channel[] = [
  {
    id: "hook",
    number: "CH 01",
    label: "Hook",
    value: "8.2 / 10",
    body: "Most viewers stayed past 0:30. Your cold open works.",
  },
  {
    id: "drop",
    number: "CH 02",
    label: "Drop-off",
    value: "▼ 0:42",
    body: "The intro dragged here. 38% of viewers skipped ahead.",
  },
  {
    id: "thumb",
    number: "CH 03",
    label: "Thumbnail",
    value: "A wins",
    body: "Thumbnail A got 31% more clicks than B from the same audience.",
  },
  {
    id: "notes",
    number: "CH 04",
    label: "Audience notes",
    value: "“rewinding this part”",
    body: "Timestamped notes from viewers who match your niche, in plain words.",
  },
];

export const CREATORS_GUIDE = {
  heading: "Tonight's TV guide",
  sub: "How a prescreen works",
  listings: [
    {
      time: "11:00 PM",
      title: "Upload your cut",
      body: "Drop a draft file or an unlisted link, plus up to three thumbnails and titles.",
    },
    {
      time: "11:05 PM",
      title: "Pick your audience",
      body: "Choose your niche and viewer mix. Pulse casts 200 synthetic viewers to match.",
    },
    {
      time: "11:15 PM",
      title: "The screening",
      body: "Every viewer watches, reacts and decides when to leave, second by second.",
    },
    {
      time: "11:30 PM",
      title: "Your report",
      body: "Retention curve, drop-off moments, thumbnail winner and viewer notes. Fix it, then post.",
    },
  ],
} as const;

export const CREATORS_SIGN_OFF = {
  heading: "Get a seat before we go on air",
  sub: "Early access is free. Join the list and we'll prescreen one of your videos with you.",
  footnote:
    "Pulse is made by Xura. Sample report numbers are for illustration.",
} as const;

export type ChoiceField = {
  name: "subscribers" | "niche" | "pain" | "price";
  label: string;
  options: string[];
};

/** Optional step-2 questions: what the waitlist teaches us about the market. */
export const CREATORS_QUESTIONS: ChoiceField[] = [
  {
    name: "subscribers",
    label: "Channel size",
    options: ["Under 10k", "10k–100k", "100k–1M", "1M+"],
  },
  {
    name: "niche",
    label: "Your niche",
    options: [
      "Tech",
      "Movies",
      "Education",
      "Cooking",
      "Comedy",
      "Gaming",
      "Vlogs",
      "Other",
    ],
  },
  {
    name: "pain",
    label: "Biggest headache",
    options: ["Thumbnails", "Retention", "Hooks", "Scripting", "Sponsor reads"],
  },
  {
    name: "price",
    label: "Worth paying per month?",
    options: ["₹0", "₹299", "₹999", "₹2,999+"],
  },
];

/* ── Prescreen page (/prescreen; "Screening Room" design, moodboard A) ── */

export const SCREENING_HERO = {
  /** Consumer brand for this page: "Prescreen by Xura AI" (owner 2026-12-21). Xura Pulse is the engine underneath, not named to creators. */
  brand: "Prescreen",
  tagline: "Your audience, before your audience.",
  /** What it is, plainly (owner 2026-12-21); the verb "prescreen" in the sub and buttons carries the name. */
  h1: ["A test audience", "for your YouTube videos."],
  sub: "Prescreen your videos with 200 AI viewers matched to your niche. See where they’d leave, what they’d rewind and what to fix, before you post. Try it free on your next upload, or one that’s already live.",
  privacy:
    "Public or unlisted links from your own channel. Never used to train models; ask and we delete the video and the report.",
} as const;

/** "Check us" section: any video is welcome (owner 2026-12-22), why a posted one is a good first test, and what lands in the inbox (sample data, labelled). */
export const SCREENING_OFFER = {
  heading: "Check us against your own analytics",
  sub: "Start with a video that’s already live. You know how it did, so you can see if we’re right. If we call your drop-offs, send the next one before you post it.",
  steps: [
    {
      title: "Paste one of your videos",
      body: "A public or unlisted YouTube link from your channel: posted or not, long video or Short.",
    },
    {
      title: "Get the report within 12 hours",
      body: "Where viewers left and why, what they rewound, and the fixes ranked by how many viewers each keeps.",
    },
    {
      title: "Hold it up to YouTube Studio",
      body: "Put our curve next to your real retention graph. Then prescreen your next cut, unlisted, before it goes live.",
    },
  ],
  email: {
    from: "Prescreen",
    subject: "Your report: I tested 5 phones under ₹20,000",
    intro:
      "200 viewers from Telugu & Tamil tech watched it. The 3 biggest moments:",
    cta: "Open the full report",
  },
  check: {
    title: "Our curve vs. your YouTube Studio",
    predicted: "Prescreen",
    actual: "YouTube Studio",
    /** Illustration of the check: the sample curve and a made-up "real" one. Replace with a real backtest once early access has one. */
    actualRetention: [
      1, 0.9, 0.76, 0.64, 0.66, 0.62, 0.61, 0.59, 0.57, 0.56, 0.53,
    ],
    note: "Illustration with sample numbers. We’ll publish real comparisons from early access.",
  },
} as const;

/**
 * The Prescreen sign-up (owner 2026-12-21): the hero has one link field; the
 * closing band shows the whole form at once (no popup, no hidden steps).
 */
export const PRE_SCREEN_FORM = {
  heroLabel: "Start a free prescreen",
  videoLabel: "Link to your YouTube video",
  videoPlaceholder: "youtube.com/watch?v=…",
  hintFull: "The free reports are taken. Join the next batch.",
  emailLabel: "Email for the report",
  emailPlaceholder: "you@channel.com",
  channelLabel: "Your YouTube channel",
  channelPlaceholder: "youtube.com/@yourchannel",
  owner:
    "It’s my channel, and I’m happy for Xura to screen this video for my report.",
  ownerError: "Tick this so we know it’s yours to screen",
  requiredLegend: "Your video",
  /** Screen readers only (owner 2026-12-21: no visible "optional" heading). */
  optionalLegend: "Optional details",
  /** Quick-choice questions shown on this form (owner 2026-12-21: no price, size or niche; we read size and niche off the channel). */
  questions: ["pain"] as const,
  /** Who the synthetic audience should be; blank = matched to the channel's own viewers. */
  audienceLabel: "Who should watch it?",
  audiencePlaceholder:
    "e.g. Telugu-speaking college students looking for a budget phone",
  audienceHint: "Leave it blank and we’ll match your channel’s audience.",
  submit: "Prescreen my video",
  submitFull: "Join the next batch",
  done: {
    title: "You’re in.",
    body: "Your report lands in your inbox within 12 hours.",
  },
  doneFull: {
    title: "You’re on the list.",
    body: "The free reports are taken; we’ll email you when the next batch opens.",
  },
} as const;

/**
 * The free-report pilot: a real cap, counted live from the lead sheet
 * (`?action=slots`, `useFreeSlots`). `cap` here is only for copy shown before
 * the count loads or when it can't; the script's `CREATOR_CAP` is the truth,
 * so keep the two equal (owner 2026-12-21: 50; no made-up "slots left").
 */
export const FREE_REPORTS = {
  cap: 50,
  kicker: {
    unknown: (cap: number) => `Free report · ${cap} videos only`,
    open: (left: number, cap: number) => `Free report · ${left} of ${cap} left`,
    full: (cap: number) =>
      `All ${cap} free reports taken · join the next batch`,
  },
  cta: {
    unknown: (cap: number) =>
      `Free for the first ${cap} videos. Public or unlisted, from your own channel.`,
    open: (left: number, cap: number) =>
      `${left} of ${cap} free reports left. Public or unlisted, from your own channel.`,
    full: (cap: number) =>
      `All ${cap} free reports are taken. Join the list and we’ll email you when the next batch opens.`,
  },
} as const;

/** Closing sign-up and sticky bar for the Prescreen page (the VHS page keeps `CREATORS_SIGN_OFF`). */
export const SCREENING_CTA = {
  heading: "Prescreen a video. Report in 12 hours.",
  sticky: {
    lead: "Prescreen one video free.",
    rest: "Within 12 hours.",
    button: "Prescreen it",
    fullLead: "Free reports are taken.",
    fullRest: "Join the next batch.",
    fullButton: "Join",
  },
} as const;

/* ── Screening Room: the sample report in depth ──
   One fictional video ("I tested 5 phones under ₹20,000", 8:24, Telugu/Tamil tech;
   localised for South Indian creators, owner 2026-12-21)
   runs through every section, so the numbers agree with each other. */

export const SAMPLE_VIDEO = {
  title: "I tested 5 phones under ₹20,000",
  niche: "Tech · Phones",
  length: "8:24",
  note: "Sample report for a made-up video. Real reports use your video and your audience.",
} as const;

export type Moment = {
  time: string;
  /** Position on the video, 0–1. */
  at: number;
  kind: "drop" | "spike" | "warn";
  title: string;
  body: string;
  quotes: string[];
};

export const REPORT_MOMENTS: Moment[] = [
  {
    time: "0:42",
    at: 42 / 504,
    kind: "drop",
    title: "The intro runs long",
    body: "28% of viewers leave between 0:42 and 1:40, before the first phone comes out. Most of them came for the camera test, not the backstory.",
    quotes: ["“bro phones chupinchu first”", "“skipping to the camera test”"],
  },
  {
    time: "3:10",
    at: 190 / 504,
    kind: "spike",
    title: "The night camera test lands",
    body: "Viewers lean in and 1 in 5 scrub back to compare the night shots. This is your best moment, and it isn't in the thumbnail or title.",
    quotes: [
      "“wait, the ₹15k one wins at night?”",
      "“semma, rewinding this part”",
    ],
  },
  {
    time: "7:55",
    at: 475 / 504,
    kind: "warn",
    title: "A false ending",
    body: "“So that's my top pick” at 7:40 reads as the end. 4% leave before the giveaway you announce at 7:55.",
    quotes: ["“oh it's not over?”"],
  },
];

/** Report headline numbers, in the metrics creators already read in YouTube Studio (owner review 2026-12-21: no invented scores). */
export const REPORT_SCORES: { label: string; value: string; unit: string }[] = [
  { label: "Still watching at 0:30", value: "97", unit: "%" },
  { label: "Retention at the end", value: "57", unit: "%" },
  { label: "Avg view duration (AVD)", value: "5:31", unit: "" },
  { label: "Most rewatched", value: "3:10", unit: "" },
];

export const THUMBNAIL_DUEL = {
  heading: "Which YouTube thumbnail gets the click?",
  sub: "Every viewer saw both, in a feed with nine other videos from the niche.",
  options: [
    {
      id: "A",
      art: "₹15K · BEATS ₹40K?",
      caption: "The phones, a ₹15K tag, a claim",
      ctr: 9.4,
    },
    {
      id: "B",
      art: "I TESTED 5 PHONES",
      caption: "Your face, no phones in shot",
      ctr: 7.2,
    },
  ],
  /** Click-through by audience segment: [A, B]. */
  segments: [
    { name: "Phone buyers", a: 12.1, b: 6.8 },
    { name: "Casual viewers", a: 8.9, b: 8.3 },
    { name: "New to the channel", a: 7.6, b: 6.2 },
  ],
  verdict:
    "A wins with every segment, by the widest margin with the viewers most likely to subscribe.",
} as const;

export const FIX_LIST = {
  heading: "What to fix before you post",
  sub: "Ranked by how many viewers each fix keeps; the thumbnail is about clicks, so it comes last. Estimates from re-screening the edited cut.",
  fixes: [
    {
      title: "Cut the intro to 20 seconds",
      detail: "Move the backstory after the first phone comes out.",
      impact: "+9 pts",
      metric: "still watching at 2:00",
    },
    {
      title: "Tease the night camera test early",
      detail:
        "One line at 0:15: “and the ₹15,000 phone beats a ₹40,000 one at night.”",
      impact: "+5 pts",
      metric: "still watching at 3:00",
    },
    {
      title: "Drop “so that's my top pick”",
      detail: "Go straight into the giveaway.",
      impact: "+4 pts",
      metric: "still watching at the end",
    },
    {
      title: "Use thumbnail A",
      detail: "Lead the title with the night-camera result too.",
      impact: "+2.2 pts",
      metric: "CTR",
    },
  ],
} as const;

export const COMPARISON = {
  heading: "How it compares",
  columns: ["When you find out", "Tells you why", "Tests thumbnails", "Cost"],
  rows: [
    {
      name: "Prescreen",
      cells: [
        "Before you post",
        "Yes, per moment",
        "Yes, by segment",
        "Free now, about $2 per report after",
      ],
      highlight: true,
    },
    {
      name: "YouTube Studio analytics",
      cells: ["After it's live", "No, only where", "No", "Free"],
      highlight: false,
    },
    {
      name: "YouTube Test & Compare",
      cells: ["After it's live", "No", "Yes, overall", "Free"],
      highlight: false,
    },
    {
      name: "Asking friends",
      cells: ["Before you post", "Sometimes", "Not reliably", "Favours"],
      highlight: false,
    },
  ],
} as const;

export const FAQ = [
  {
    q: "How do I find out why viewers leave my YouTube video?",
    a: "YouTube Studio shows you where retention drops, not why. Prescreen shows the same curve from 200 AI viewers matched to your niche, with the reason at each drop-off in their own words, and the fixes ranked by how many viewers each keeps.",
  },
  {
    q: "Can I test my thumbnail before I post?",
    a: "Yes. Every viewer sees your thumbnails in a feed with other videos from your niche, and the report gives the click-through rate for each by audience segment. To see how a thumbnail looks in the feed first, try the free thumbnail tester.",
  },
  {
    q: "What is a synthetic viewer?",
    a: "An AI model of one person in your audience: their age, habits, what they watch and why they click. Each one watches your video second by second and decides, like a real viewer would, whether to keep watching.",
  },
  {
    q: "How accurate is it?",
    a: "We're measuring that now. In early access we compare each prescreen with how the video does once it's live, and we'll share those numbers with the people on the list before we ask anyone to pay.",
  },
  {
    q: "Should I test a new video or one I've already posted?",
    a: "Either works. For a new video, upload it as unlisted and paste the link, so you can fix it before you post. A posted one lets you check us: put our report next to your YouTube Studio retention graph and see if we called your drop-offs.",
  },
  {
    q: "What happens to my video?",
    a: "We screen it for your report only. It's never used to train models, and if you ask, we delete the video and the report. We only screen videos from the channel you tell us is yours.",
  },
  {
    q: "What will it cost?",
    a: "Your first prescreen is free while the 50 free reports last. After that, expect about $2 per prescreen (one video, one report). Final pricing isn't set yet; early-access creators hear it first.",
  },
  {
    q: "Does it work for Instagram Reels or TikTok?",
    a: "Not yet. It works for YouTube today, both long videos and Shorts. Instagram Reels and TikTok are coming next.",
  },
] as const;

/** Re-screen estimate for the fixed sample cut: same points as the original curve (ends at 67%). */
export const RESCREEN = {
  retentionAfter: [
    1, 0.97, 0.86, 0.81, 0.82, 0.78, 0.75, 0.72, 0.7, 0.68, 0.67,
  ],
  line: "Re-screen the edited cut with the same audience:",
  before: { label: "First cut", value: "57%" },
  after: { label: "New cut (estimate)", value: "67%" },
  metric: "retention at the end",
} as const;

/** Stock media for the Screening Room (Pexels; credits in public/assets/photos/CREDITS.txt). */
export const CREATORS_MEDIA = {
  screen: {
    src: "/assets/video/creators-screen-loop.mp4",
    mobileSrc: "/assets/video/creators-screen-loop-mobile.mp4",
    poster: "/assets/video/creators-screen-loop-poster.webp",
  },
  phones: { src: "/assets/photos/creators-phones.webp", alt: "" },
  presenter: { src: "/assets/photos/creators-presenter.webp", alt: "" },
} as const;

/* ── Sample report per niche (switcher on the Screening Room report) ──
   Fictional videos, illustrative numbers; Tech is the page-wide sample. */

export type NicheReport = {
  id: string;
  label: string;
  video: { title: string; niche: string; length: string; durationSec: number };
  retention: readonly number[];
  scores: readonly { label: string; value: string; unit: string }[];
  moments: Moment[];
};

const moment = (
  sec: number,
  duration: number,
  m: Omit<Moment, "at" | "time">,
): Moment => ({
  ...m,
  at: sec / duration,
  time: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`,
});

const scores = (at30: string, end: string, avd: string, rewatch: string) => [
  { label: "Still watching at 0:30", value: at30, unit: "%" },
  { label: "Retention at the end", value: end, unit: "%" },
  { label: "Avg view duration (AVD)", value: avd, unit: "" },
  { label: "Most rewatched", value: rewatch, unit: "" },
];

export const NICHE_REPORTS: NicheReport[] = [
  {
    id: "tech",
    label: "Tech",
    video: {
      title: SAMPLE_VIDEO.title,
      niche: SAMPLE_VIDEO.niche,
      length: SAMPLE_VIDEO.length,
      durationSec: 504,
    },
    retention: CREATORS_NOW_PLAYING.retention,
    scores: REPORT_SCORES,
    moments: REPORT_MOMENTS,
  },
  {
    id: "movies",
    label: "Movies",
    video: {
      title: "FDFS review: the big Sankranti release (no spoilers)",
      niche: "Movies · Telugu reviews",
      length: "14:10",
      durationSec: 850,
    },
    retention: [1, 0.88, 0.62, 0.57, 0.55, 0.6, 0.56, 0.52, 0.49, 0.45, 0.41],
    scores: scores("96", "41", "6:48", "6:20"),
    moments: [
      moment(65, 850, {
        kind: "drop",
        title: "The plot recap runs long",
        body: "31% leave between 1:05 and 2:50 while you retell the trailer. They came for your verdict.",
        quotes: ["“review cheppu bro, story kaadu”", "“skip to the rating”"],
      }),
      moment(380, 850, {
        kind: "spike",
        title: "The interval-block breakdown",
        body: "Viewers lean in and 1 in 4 rewinds. Give your one-line take on it in the first 30 seconds.",
        quotes: ["“interval scene goosebumps”", "“rewatched this 3 times”"],
      }),
      moment(750, 850, {
        kind: "warn",
        title: "The rating comes too late",
        body: "You give the rating at 12:30, after the outro music starts. 6% leave before they hear it.",
        quotes: ["“rating enti bro?”"],
      }),
    ],
  },
  {
    id: "education",
    label: "Education",
    video: {
      title: "SIP vs FD: what ₹5,000 a month becomes",
      niche: "Education · personal finance",
      length: "11:02",
      durationSec: 662,
    },
    retention: [1, 0.82, 0.66, 0.63, 0.64, 0.68, 0.62, 0.56, 0.52, 0.5, 0.48],
    scores: scores("92", "48", "5:55", "4:15"),
    moments: [
      moment(30, 662, {
        kind: "drop",
        title: "The definitions come before the hook",
        body: "18% leave in the first minute while you define terms. Lead with the ₹5,000-a-month example instead.",
        quotes: ["“ok but why should I care”"],
      }),
      moment(255, 662, {
        kind: "spike",
        title: "The 20-year number",
        body: "Retention rises here: viewers rewind to check the maths. It's your hook, buried at 4:15.",
        quotes: ["“wait, ₹50 lakh?”", "“pausing to do the math”"],
      }),
      moment(460, 662, {
        kind: "warn",
        title: "A wall of formulas",
        body: "Viewers on phones leave: 10 points lost in 90 seconds. Show one number at a time.",
        quotes: ["“too small to read on my phone”"],
      }),
    ],
  },
  {
    id: "cooking",
    label: "Cooking",
    video: {
      title: "Hyderabadi chicken biryani in a pressure cooker",
      niche: "Cooking · home recipes",
      length: "9:30",
      durationSec: 570,
    },
    retention: [1, 0.93, 0.8, 0.71, 0.66, 0.7, 0.68, 0.64, 0.6, 0.57, 0.52],
    scores: scores("96", "52", "5:12", "5:05"),
    moments: [
      moment(130, 570, {
        kind: "drop",
        title: "The ingredients list drags",
        body: "Viewers who already have the masalas skip: 14% leave between 2:10 and 3:40. Put the list on screen and keep cooking.",
        quotes: ["“ingredients description lo pettandi”"],
      }),
      moment(305, 570, {
        kind: "spike",
        title: "Opening the cooker",
        body: "The first look after the whistle is the most rewatched moment. Put it in the thumbnail.",
        quotes: ["“aa colour chudu 🔥”", "“semma, rewinding this”"],
      }),
      moment(500, 570, {
        kind: "warn",
        title: "The sponsor read lands last",
        body: "Few are left to hear it: 5% leave the moment it starts.",
        quotes: ["“oh it's an ad”"],
      }),
    ],
  },
];

/** Value of a 0–1 sampled curve at progress p (0–1), linear between points. */
export function curveAt(r: readonly number[], p: number): number {
  const x = Math.min(Math.max(p, 0), 1) * (r.length - 1);
  const i = Math.floor(x);
  const next = r[Math.min(i + 1, r.length - 1)];
  return r[i] + (next - r[i]) * (x - i);
}

/** "Watch a screening run": the Pulse product's live-run replica, fed the sample video. */
export const PULSE_PRODUCT = {
  heading: "Watch a screening run",
  sub: "The screen behind every report: 200 viewers react second by second. Shown with the sample video.",
  note: "Product screen, recreated with sample data.",
  live: {
    title: "I tested 5 phones under ₹20,000 · First cut",
    audience: "200 people from Telugu & Tamil tech · Live",
    labels: {
      yes: "Kept watching",
      maybe: "Skipping ahead",
      no: "Clicked away",
      wait: "Still watching",
    },
    tally: [
      { mood: "yes", n: 98 },
      { mood: "maybe", n: 41 },
      { mood: "no", n: 29 },
    ],
    reacted: { n: 168, of: 200 },
    quotes: [
      {
        who: "Karthik, 24",
        role: "Phone buyer",
        text: "Camera samples first, bro.",
        mood: "yes",
      },
      {
        who: "Divya, 19",
        role: "College student",
        text: "Phones eppo varum?",
        mood: "maybe",
      },
      {
        who: "Arjun, 31",
        role: "Budget shopper",
        text: "Just put the prices in the description.",
        mood: "no",
      },
    ],
  },
} as const;

/** Reaction bubbles over the hero audience, keyed to the sample video's moments. */
export const CINEMA_BUBBLES = {
  idle: [
    "bro intro bagundi",
    "which phone is that?",
    "camera samples chupinchu",
    "hmm",
    "₹20k lo idhi?",
    "subscribed",
  ],
  drop: [
    "phones eppo varum macha",
    "skipping ahead",
    "intro konchem long",
    "get to the phones",
  ],
  spike: [
    "wait, the ₹15k one wins?",
    "rewinding this",
    "semma camera",
    "night shots keka 🔥",
  ],
  warn: ["oh it's not over?", "is that the end?"],
} as const;
