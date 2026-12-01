/**
 * /apps page copy. Facts from the product (Xura-main src/server/custom-apps,
 * apps/catalog.js, docs/apps-ui-style-guide.md). The catalog apps are marked
 * "planned" in the product, so they're presented as examples you can build,
 * not as ready-made apps.
 */

export const APPS_HERO = {
  h1: "Describe the app you need. Xura builds it.",
  sub: "Tell Xura in plain words what your team should work through. It asks a few questions, then builds a working app on your data that your team can use the same day.",
} as const;

export const APPS_STEPS = {
  label: "How it's built",
  heading: "From a sentence to a working app",
  steps: [
    { title: "Describe it", body: "\"A hiring pipeline: candidates by stage, where they drop off, this week's interviews.\"" },
    { title: "Answer a few questions", body: "Xura asks one thing at a time, with likely answers to tap, like which stages or who owns each record." },
    { title: "Publish", body: "The app goes live in your workspace, on your data, for the people you add." },
    { title: "Change it in chat", body: "\"Add a priority field.\" \"Show offers by team.\" Every change is versioned." },
  ],
} as const;

export const APPS_ANATOMY = {
  label: "What's in every app",
  heading: "A real app, not a dashboard",
  items: [
    { title: "Records you work through", body: "A ranked list with a detail view, actions, notes and a timeline for every record." },
    { title: "Pages for the work", body: "An overview with the numbers that matter, charts, a pipeline board, a calendar and tables." },
    { title: "Ask Xura inside", body: "Ask where candidates drop off or which renewals are at risk, without leaving the app." },
    { title: "Alerts", body: "What needs attention and what just went wrong surface as tasks and alerts." },
    { title: "Your brand", body: "Colours and fonts come from your company's brand kit automatically." },
    { title: "Access you control", body: "Only the people you add can open the app, with their own permissions." },
  ],
} as const;

export const APPS_EXAMPLES = {
  label: "Examples",
  heading: "Apps teams build with Xura",
  items: [
    { name: "Hiring pipeline", body: "Candidates by stage, where they drop off, offers out and this week's interviews." },
    { name: "Renewals desk", body: "Every renewal due in the next 90 days with health, owner and next step, so nothing renews by surprise." },
    { name: "Billing exceptions", body: "Failed payments, card declines and invoice errors in one queue, worked until they're resolved." },
    { name: "Churn rescue", body: "At-risk customers ranked by revenue and warning signs, with save plays and outcomes tracked." },
    { name: "Expansion pipeline", body: "Accounts showing upgrade signals, ranked by likely revenue, with the play for each." },
    { name: "Deviation and CAPA tracker", body: "Open deviations and CAPAs by owner and age, with what's overdue flagged." },
  ],
} as const;

export const APPS_COMPARE = {
  label: "Apps, workflows or AI employees?",
  heading: "Use the right one for the job",
  items: [
    { title: "Apps", body: "When your team needs a place to work through records together: candidates, renewals, cases." },
    { title: "Workflows", body: "When a process should run on a trigger or schedule, with approvals along the way." },
    { title: "AI employees", body: "When you want a teammate to ask, who drafts reviews, decks and briefs for you." },
  ],
} as const;

export const APPS_FAQ = [
  { q: "Do I need to code to build an app?", a: "No. You describe the app in chat and answer a few questions. Xura builds and checks the app before you publish it." },
  { q: "Where does an app's data come from?", a: "From the systems Xura is connected to in your workspace, plus anything your team adds in the app." },
  { q: "Who can see an app?", a: "Only the people you add. Each app has its own members and access." },
  { q: "Do apps work on a phone?", a: "Yes. Every app adapts to a phone screen, with the same pages, records and Ask Xura. There is nothing extra to build." },
  { q: "Where do app alerts go?", a: "To Microsoft Teams, WhatsApp or email, for the people you choose. Each alert links back to the record in the app." },
  { q: "What if a change breaks something?", a: "Every change is saved as a version. You can see what changed and restore an earlier version at any time." },
  { q: "Can our team build apps for us?", a: "Yes. During a deployment our team builds apps around your processes, then your team can change them in chat." },
] as const;

/* Lifecycle sections (ADR 2026-12-01): create → set up → build → mobile → manage. */

export const APPS_CREATE = {
  label: "01 · Create",
  heading: "Start with a sentence",
  lead: "Open a new app and say what your team needs to work through. You don't pick templates or draw screens.",
  points: [
    { title: "Say what it's for", body: "Name the records and the questions the app should answer, the way you'd brief a colleague." },
    { title: "Answer one question at a time", body: "Xura asks about stages, owners and fields, with likely answers you can tap." },
    { title: "See the plan before it's built", body: "The records, pages and charts Xura will build are listed as you go, so you can change course early." },
  ],
} as const;

export const APPS_SETUP = {
  label: "02 · Set up",
  heading: "Connect your data and choose who gets in",
  lead: "Before you publish, point the app at the systems it reads from and decide who can open it.",
  points: [
    { title: "Data from your connected systems", body: "The app reads from the tools Xura is already connected to, like your ATS or calendar, and stays in sync." },
    { title: "Members and permissions", body: "Add people or teams and choose who can edit and who can only view." },
    { title: "Your brand, automatically", body: "Colours and fonts come from your brand kit, so the app looks like your company's own." },
  ],
} as const;

export const APPS_BUILD = {
  label: "03 · Build",
  heading: "Pages your team actually works in",
  lead: "Every app is built around records you act on, not just charts to look at.",
  points: [
    { title: "Boards, lists and calendars", body: "Move a candidate between stages, sort a queue by priority, or see the week's interviews." },
    { title: "A detail view for every record", body: "Actions, notes and a full timeline of what happened, in one panel." },
    { title: "Overview with the numbers that matter", body: "Week-on-week changes and where things drop off, worked out from your data." },
  ],
} as const;

export const APPS_MOBILE = {
  label: "Desktop and mobile",
  heading: "The same app on your phone",
  lead: "Every app adapts to a phone screen. The numbers, the drop-off chart and this week's interviews stay one tap away, and the menu moves to the bottom of the screen.",
  points: [
    { title: "One app, every screen", body: "There is nothing to build twice. The layout changes to fit the screen." },
    { title: "Act on the go", body: "Add a candidate, move a stage or ask Xura a question from your phone." },
  ],
} as const;

export const APPS_MANAGE = {
  label: "04 · Manage",
  heading: "Change it in chat, with every version kept",
  lead: "Apps change as your process changes. Ask for the change and Xura makes it.",
  points: [
    { title: "Ask for changes in plain words", body: "\"Add a priority field.\" \"Show offers by team.\" The app updates and you can check it before it goes live." },
    { title: "Every change is versioned", body: "See what changed and when, and restore an earlier version in one click." },
    { title: "Alerts when something needs attention", body: "Overdue records and failed syncs show up as tasks and alerts for the right people." },
  ],
} as const;

export const APPS_BRAND = {
  label: "Branding",
  heading: "Every app looks like your company built it",
  lead: "Xura reads your brand kit, its logo, colours and fonts, and applies it to every app automatically. Update the kit and every app follows.",
  kits: [
    { kit: "", company: "Northwind", initial: "N", font: "Inter" },
    { kit: "app-kit-green", company: "Evergreen Labs", initial: "E", font: "Figtree" },
    { kit: "app-kit-plum", company: "Plumline", initial: "P", font: "DM Sans" },
  ],
} as const;

export const APPS_ALERTS = {
  label: "Notifications",
  heading: "Alerts reach your team where they already work",
  lead: "When something in an app needs attention, Xura tells the right people in Microsoft Teams, on WhatsApp or by email. They can act from the message or open the app.",
  channels: [
    { title: "Microsoft Teams", body: "Posts to the team's channel, with the numbers and a button to open the app." },
    { title: "WhatsApp", body: "A message with quick replies, so people can act from their phone in one tap." },
    { title: "Email", body: "A daily or weekly summary of what changed and what needs attention." },
  ],
} as const;
