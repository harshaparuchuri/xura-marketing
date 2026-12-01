import type { ReactNode } from "react";

/**
 * App builder previews — coded replicas of the screens behind each stage of
 * building a Xura app, for the /apps lifecycle sections (ADR 2026-12-01). All
 * share the Hiring pipeline app's data and `app-*` colours so they read as one
 * app across the page (see `HiringAppPreview`). Server components, decorative.
 *
 * Desktop screens are drawn at 40 × 25rem (16:10); `PhoneFrame` is 18 × 37rem
 * (real phone proportions). Content past the frame is clipped at the bottom.
 * Callers wrap each screen in `ScreenFit` so it scales like an image.
 *
 * - `AppCreateChat`   — describe the app; Xura asks, plan builds up beside it
 * - `AppSetupPanel`   — data, members & access, brand, alert channels
 * - `AppBoardPreview` — the Pipeline board with a record's detail panel
 * - `AppManagePanel`  — a change asked in chat + version history and diff
 * - `PhoneFrame`      — realistic phone shell (rim, island, status bar, home bar)
 * - `HiringAppMobile` — the Hiring app's Overview inside `PhoneFrame`
 */

const Frame = ({
  title,
  children,
  menu = "Overview",
  sidebar = true,
}: {
  title: string;
  children: ReactNode;
  menu?: string;
  sidebar?: boolean;
}) => (
  <div
    aria-hidden
    className="flex h-[25rem] w-[40rem] flex-col overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product"
  >
    <div className="flex items-center gap-3 px-4 py-2.5 text-xs">
      <span className="flex gap-1">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </span>
      <span className="ml-2 text-muted">← Apps /</span>
      <span className="font-semibold">{title}</span>
      <span className="ml-auto rounded-full border border-app-brand-soft bg-background px-2.5 py-0.5 text-[0.6875rem] font-medium text-app-brand">
        ✦ Ask Xura
      </span>
    </div>
    <div
      className={`grid min-h-0 flex-1 gap-1.5 px-1.5 pb-1.5 ${sidebar ? "grid-cols-[6.5rem_1fr]" : "grid-cols-[2rem_1fr]"}`}
    >
      <ul
        className={`space-y-0.5 pt-1 text-[0.6875rem] ${sidebar ? "" : "text-center"}`}
      >
        {/* Collapsed (sidebar={false}): an icon rail, as in the product's collapsed menu. */}
        {[
          ["Overview", "▦"],
          ["Pipeline", "▥"],
          ["Interviews", "◷"],
          ["Settings", "⚙"],
        ].map(([m, icon]) => (
          <li
            key={m}
            className={`rounded-md py-1.5 ${sidebar ? "px-2.5" : ""} ${m === menu ? "bg-line font-medium" : "text-muted"}`}
          >
            {sidebar ? m : icon}
          </li>
        ))}
      </ul>
      <div className="min-h-0 overflow-hidden rounded-xl bg-background p-4">
        {children}
      </div>
    </div>
  </div>
);

const Avatar = ({
  name,
  tone = "bg-app-brand-soft",
}: {
  name: string;
  tone?: string;
}) => (
  <span
    className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[0.5rem] font-semibold text-foreground ${tone}`}
  >
    {name
      .split(" ")
      .filter((w) => /^[A-Za-z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join("")}
  </span>
);

/* ----------------------------------------------------------- Create */

const CHIPS = [
  "Applied → Screened → Interviewed → Offer → Hired",
  "Use our Greenhouse stages",
  "Something else",
] as const;

const PLAN = [
  {
    t: "Records",
    d: "Candidates: name, role, stage, owner, source",
    done: true,
  },
  {
    t: "Pages",
    d: "Overview, Pipeline board, This week's interviews",
    done: true,
  },
  { t: "Charts", d: "Drop-off by stage, applications per week", done: true },
  { t: "Stages", d: "Waiting for your answer", done: false },
  { t: "Owners", d: "Who is responsible for each candidate", done: false },
] as const;

export const AppCreateChat = () => (
  <div
    aria-hidden
    className="flex h-[25rem] w-[40rem] overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product"
  >
    <div className="flex w-[23rem] flex-col bg-background p-4 text-xs">
      <p className="text-[0.6875rem] font-semibold text-muted">New app</p>
      <div className="mt-3 flex-1 space-y-3">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-background">
          A hiring pipeline: candidates by stage, where they drop off, and this
          week&apos;s interviews.
        </p>
        <div className="space-y-1.5">
          <p className="text-[0.625rem] font-medium text-app-brand">✦ Xura</p>
          <p className="max-w-[90%] rounded-2xl rounded-bl-sm border border-line px-3 py-2">
            I&apos;ll build it on your Greenhouse candidates. Who should be able
            to open it?
          </p>
        </div>
        <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-background">
          The hiring team and leadership.
        </p>
        <div className="space-y-1.5">
          <p className="text-[0.625rem] font-medium text-app-brand">✦ Xura</p>
          <p className="max-w-[90%] rounded-2xl rounded-bl-sm border border-line px-3 py-2">
            Got it. Which stages does a candidate move through?
            <span className="mt-0.5 block text-[0.625rem] text-muted">
              Question 3 of 4
            </span>
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {CHIPS.map((c, i) => (
              <li
                key={c}
                className={`rounded-full px-2.5 py-1 text-[0.625rem] ${i === 0 ? "bg-app-brand text-background" : "border border-line"}`}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="rounded-xl border border-line px-3 py-2 text-muted">
        Reply to Xura…
      </p>
    </div>
    <div className="flex-1 p-4 text-xs">
      <p className="font-semibold">Plan</p>
      <p className="text-[0.625rem] text-muted">Updates as you answer</p>
      <ul className="mt-3 space-y-2">
        {PLAN.map((p) => (
          <li key={p.t} className="flex gap-2 rounded-lg bg-background p-2">
            <span
              className={`mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full text-[0.5rem] ${p.done ? "bg-app-positive text-background" : "border border-line"}`}
            >
              {p.done ? "✓" : ""}
            </span>
            <span>
              <span className="block font-medium">{p.t}</span>
              <span
                className={`text-[0.625rem] ${p.done ? "text-muted" : "text-app-brand"}`}
              >
                {p.d}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

/* ----------------------------------------------------------- Set up */

const SOURCES = [
  { name: "Greenhouse", note: "128 candidates", on: true },
  { name: "Google Calendar", note: "14 interviews", on: true },
  { name: "Google Sheets", note: "Headcount plan", on: true },
  { name: "Workday", note: "Not connected", on: false },
] as const;

const MEMBERS = [
  { who: "Priya Shah", role: "Owner" },
  { who: "Hiring managers (6)", role: "Can edit" },
  { who: "Recruiters (3)", role: "Can edit" },
  { who: "Leadership (4)", role: "View only" },
] as const;

const CHANNELS = [
  { c: "Microsoft Teams", d: "#hiring", on: true },
  { c: "WhatsApp", d: "Owners only", on: true },
  { c: "Email", d: "Weekly summary", on: true },
] as const;

const Toggle = ({ on }: { on: boolean }) => (
  <span
    className={`flex h-3 w-5 items-center rounded-full p-px ${on ? "justify-end bg-app-brand" : "bg-line"}`}
  >
    <span className="size-2.5 rounded-full bg-background" />
  </span>
);

export const AppSetupPanel = () => (
  <Frame title="Hiring pipeline" menu="Settings">
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold">Settings</p>
      <span className="rounded-md bg-app-brand px-2.5 py-1 text-[0.6875rem] font-medium text-background">
        Publish
      </span>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2.5 text-[0.6875rem]">
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Data</p>
        <ul className="mt-1.5 space-y-1.5">
          {SOURCES.map((s) => (
            <li key={s.name} className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${s.on ? "bg-app-positive" : "bg-line"}`}
              />
              <span className="font-medium">{s.name}</span>
              <span className="ml-auto text-[0.625rem] text-muted">
                {s.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Members &amp; access</p>
        <ul className="mt-1.5 space-y-1">
          {MEMBERS.map((m) => (
            <li key={m.who} className="flex items-center gap-2">
              <Avatar name={m.who} />
              {m.who}
              <span className="ml-auto rounded-full border border-line px-1.5 text-[0.625rem] text-muted">
                {m.role}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <div className="flex items-baseline justify-between">
          <p className="font-semibold">Brand</p>
          <p className="text-[0.625rem] text-muted">From your brand kit</p>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-xs font-bold text-background">
            N
          </span>
          <span className="size-5 rounded bg-app-brand" />
          <span className="size-5 rounded bg-app-brand-mid" />
          <span className="size-5 rounded bg-app-brand-soft" />
          <span className="ml-auto text-right">
            <span className="block font-semibold">Aa Inter</span>
            <span className="text-[0.625rem] text-muted">
              Headings and body
            </span>
          </span>
        </div>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Alerts</p>
        <ul className="mt-1.5 space-y-1.5">
          {CHANNELS.map((c) => (
            <li key={c.c} className="flex items-center gap-2">
              {c.c}
              <span className="text-[0.625rem] text-muted">{c.d}</span>
              <span className="ml-auto">
                <Toggle on={c.on} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="mt-2 rounded-lg bg-line-soft px-3 py-1.5 text-[0.6875rem]">
      <span className="font-medium">Checks passed.</span>{" "}
      <span className="text-muted">
        Every page loads, all charts have data, 13 people will get access.
      </span>
    </div>
  </Frame>
);

/* ----------------------------------------------------------- Build */

type Cand = {
  n: string;
  r: string;
  tag?: string;
  when: string;
  active?: boolean;
};

const BOARD: { stage: string; cards: Cand[] }[] = [
  {
    stage: "Applied",
    cards: [
      { n: "Ravi Iyer", r: "Engineer", when: "2d" },
      { n: "Mia Lopez", r: "Sales", when: "3d" },
      { n: "Tom Weber", r: "Engineer", tag: "Referral", when: "4d" },
      { n: "Zoe Hart", r: "Designer", when: "5d" },
    ],
  },
  {
    stage: "Screened",
    cards: [
      { n: "Maya Chen", r: "Engineer", tag: "High", when: "1d" },
      { n: "Leo Park", r: "Sales", when: "5d" },
      { n: "Nina Rao", r: "Engineer", tag: "Referral", when: "6d" },
    ],
  },
  {
    stage: "Interviewed",
    cards: [
      { n: "Ana Ruiz", r: "Designer", tag: "High", when: "Tue", active: true },
      { n: "Sam Okoro", r: "Engineer", when: "Thu" },
    ],
  },
  {
    stage: "Offer",
    cards: [
      { n: "Jon Bell", r: "Engineer", tag: "Expires Fri", when: "6d" },
      { n: "Kai Moore", r: "Sales", tag: "Accepted", when: "2d" },
    ],
  },
  {
    stage: "Hired",
    cards: [
      { n: "Lily Grant", r: "Designer", when: "Nov 18" },
      { n: "Omar Aziz", r: "Engineer", when: "Nov 4" },
    ],
  },
];

export const AppBoardPreview = () => (
  <Frame title="Hiring pipeline" menu="Pipeline" sidebar={false}>
    <div className="flex items-center gap-2">
      <p className="text-sm font-semibold">Pipeline</p>
      <span className="ml-2 rounded-full bg-foreground px-2 py-0.5 text-[0.625rem] text-background">
        All roles
      </span>
      <span className="rounded-full border border-line px-2 py-0.5 text-[0.625rem]">
        Engineer
      </span>
      <span className="rounded-full border border-line px-2 py-0.5 text-[0.625rem]">
        My candidates
      </span>
      <span className="ml-auto rounded-md bg-app-brand px-2 py-1 text-[0.625rem] font-medium text-background">
        + Add candidate
      </span>
    </div>
    <div className="mt-3 text-[0.6875rem]">
      <div className="grid grid-cols-5 gap-1.5">
        {BOARD.map((col) => (
          <div key={col.stage} className="rounded-lg bg-line-soft p-1.5">
            <p className="flex justify-between gap-1 px-0.5 font-medium">
              {col.stage}
              <span className="text-muted">{col.cards.length}</span>
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {col.cards.map((c) => (
                <li
                  key={c.n}
                  className={`rounded-md bg-background p-1.5 ${c.active ? "ring-1 ring-app-brand" : ""}`}
                >
                  <span className="flex items-center gap-1.5">
                    <Avatar name={c.n} />
                    <span className="whitespace-nowrap font-medium">{c.n}</span>
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-1 text-[0.625rem] text-muted">
                    {c.r}
                    <span>{c.when}</span>
                  </span>
                  {c.tag ? (
                    <span
                      className={`mt-1 inline-block rounded px-1 text-[0.5625rem] font-medium ${c.tag === "Expires Fri" ? "bg-line-soft text-app-negative" : c.tag === "Accepted" ? "bg-line-soft text-app-positive" : "bg-app-brand-soft text-app-brand"}`}
                    >
                      {c.tag}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

/* ----------------------------------------------------------- Manage */

const VERSIONS = [
  {
    v: "v4",
    what: "Priority field on candidates",
    by: "Priya",
    when: "Just now",
    live: true,
  },
  { v: "v3", what: "Offers by team chart", by: "Dan", when: "Yesterday" },
  { v: "v2", what: "This week's interviews page", by: "Priya", when: "Nov 26" },
  { v: "v1", what: "First published", by: "Priya", when: "Nov 24" },
] as const;

export const AppManagePanel = () => (
  <div
    aria-hidden
    className="flex h-[25rem] w-[40rem] overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product"
  >
    <div className="flex w-[17rem] flex-col bg-background p-4 text-xs">
      <p className="text-[0.6875rem] font-semibold text-muted">
        Change Hiring pipeline
      </p>
      <div className="mt-3 flex-1 space-y-2.5">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-background">
          Add a priority field to candidates.
        </p>
        <div className="space-y-1.5">
          <p className="text-[0.625rem] font-medium text-app-brand">✦ Xura</p>
          <p className="max-w-[92%] rounded-2xl rounded-bl-sm border border-line px-3 py-2">
            Added Priority (High, Normal, Low) to every candidate, a filter on
            the Pipeline page and a tag on each card. Checks passed.
          </p>
          <span className="inline-block rounded-md bg-app-brand px-2.5 py-1 text-[0.625rem] font-medium text-background">
            Publish v4
          </span>
        </div>
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-background">
          Also alert me on WhatsApp when a High candidate waits 3 days.
        </p>
        <p className="text-[0.625rem] text-muted">
          ✦ Xura is updating the app…
        </p>
      </div>
      <p className="rounded-xl border border-line px-3 py-2 text-muted">
        Ask for a change…
      </p>
    </div>
    <div className="flex-1 p-4 text-[0.6875rem]">
      <p className="text-xs font-semibold">Versions</p>
      <ul className="mt-2 divide-y divide-line rounded-lg border border-line bg-background">
        {VERSIONS.map((r) => (
          <li key={r.v} className="flex items-center gap-2 px-2.5 py-2">
            <span className="w-5 font-mono text-muted">{r.v}</span>
            <span>
              <span className="block font-medium">{r.what}</span>
              <span className="text-[0.625rem] text-muted">
                {r.by} · {r.when}
              </span>
            </span>
            {"live" in r ? (
              <span className="ml-auto rounded-full bg-app-brand px-2 py-0.5 text-[0.625rem] text-background">
                Live
              </span>
            ) : (
              <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[0.625rem]">
                Restore
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs font-semibold">What changed in v4</p>
      <ul className="mt-1.5 space-y-1 rounded-lg border border-line bg-background p-2.5 font-mono text-[0.625rem]">
        <li className="text-app-positive">
          + Field: Priority (High · Normal · Low)
        </li>
        <li className="text-app-positive">+ Filter: Priority on Pipeline</li>
        <li className="text-app-positive">+ Tag on candidate cards</li>
        <li className="text-muted">~ 128 candidates set to Normal</li>
      </ul>
    </div>
  </div>
);

/* ----------------------------------------------------------- Phone */

/** Realistic phone shell, 18 × 37rem. Children fill the screen below the status bar. */
export const PhoneFrame = ({
  children,
  screen = "bg-line-soft",
}: {
  children: ReactNode;
  screen?: string;
}) => (
  <div aria-hidden className="relative h-[37rem] w-[18rem]">
    <span className="absolute -left-[3px] top-[16%] h-6 w-[3px] rounded-l-sm bg-foreground/80" />
    <span className="absolute -left-[3px] top-[24%] h-10 w-[3px] rounded-l-sm bg-foreground/80" />
    <span className="absolute -left-[3px] top-[33%] h-10 w-[3px] rounded-l-sm bg-foreground/80" />
    <span className="absolute -right-[3px] top-[27%] h-16 w-[3px] rounded-r-sm bg-foreground/80" />
    <div className="h-full rounded-[3rem] bg-gradient-to-br from-muted via-foreground/70 to-muted p-[3px] shadow-product">
      <div className="h-full rounded-[2.85rem] bg-foreground p-2.5">
        <div
          className={`relative flex h-full flex-col overflow-hidden rounded-[2.35rem] text-foreground ${screen}`}
        >
          <div className="flex items-center justify-between px-6 pb-1 pt-3 text-[0.6875rem] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 h-6 w-20 -translate-x-1/2 rounded-full bg-foreground" />
            <span className="flex items-center gap-1">
              <span className="flex items-end gap-px">
                {["h-1", "h-1.5", "h-2", "h-2.5"].map((h) => (
                  <span
                    key={h}
                    className={`w-[3px] rounded-[1px] bg-foreground ${h}`}
                  />
                ))}
              </span>
              <span className="text-[0.5625rem]">5G</span>
              <span className="ml-0.5 h-2.5 w-5 rounded-[3px] border border-foreground/50 p-px">
                <span className="block h-full w-3/4 rounded-[1px] bg-foreground" />
              </span>
            </span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col">
            {children}
          </div>
          <div className="absolute inset-x-0 bottom-1.5 flex justify-center">
            <span className="h-1 w-24 rounded-full bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const M_NUMBERS = [
  {
    label: "Active candidates",
    value: "11",
    change: "+22.2%",
    tone: "text-app-positive",
  },
  {
    label: "Offers out",
    value: "1",
    change: "−50%",
    tone: "text-app-negative",
  },
] as const;

const M_FUNNEL = [
  { stage: "Applied", n: 11, pct: 100 },
  { stage: "Screened", n: 7, pct: 64 },
  { stage: "Interviewed", n: 4, pct: 36 },
  { stage: "Offer", n: 2, pct: 18 },
  { stage: "Hired", n: 1, pct: 9 },
] as const;

/** The Hiring pipeline app's Overview as it renders on a phone. */
export const HiringAppMobile = () => (
  <PhoneFrame>
    <div className="flex items-center gap-2 px-4 py-2 text-xs">
      <span className="text-muted">☰</span>
      <span className="font-semibold">Hiring pipeline</span>
      <span className="ml-auto rounded-full border border-app-brand-soft bg-background px-2 py-0.5 text-[0.625rem] font-medium text-app-brand">
        ✦ Ask
      </span>
    </div>
    <div className="min-h-0 flex-1 space-y-2.5 overflow-hidden rounded-t-xl bg-background p-3">
      <p className="text-base font-semibold tracking-tight">Overview</p>
      <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-line">
        {M_NUMBERS.map((n) => (
          <div key={n.label} className="border-line p-2 not-last:border-r">
            <p className="text-[0.5625rem] text-muted">{n.label}</p>
            <p className="text-lg font-bold">{n.value}</p>
            <p className={`text-[0.5625rem] font-semibold ${n.tone}`}>
              {n.change}
            </p>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-line p-2">
        <p className="text-[0.6875rem] font-semibold">
          Where candidates drop off
        </p>
        <ul className="mt-1.5 space-y-1">
          {M_FUNNEL.map((f, i) => (
            <li
              key={f.stage}
              className="grid grid-cols-[4.25rem_1fr_1rem] items-center gap-1.5 text-[0.625rem]"
            >
              <span>{f.stage}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-line-soft">
                <span
                  className={`block h-full rounded-full ${i === 0 ? "bg-app-brand" : "bg-app-brand-mid"}`}
                  style={{ width: `${f.pct}%` }}
                />
              </span>
              <span className="text-right">{f.n}</span>
            </li>
          ))}
        </ul>
        <p className="mt-1.5 inline-block rounded-full bg-foreground px-1.5 py-0.5 text-[0.5625rem] text-background">
          ● Biggest drop: Offer
        </p>
      </div>
      <div className="rounded-lg border border-line p-2 text-[0.625rem]">
        <p className="text-[0.6875rem] font-semibold">
          This week&apos;s interviews
        </p>
        <ul className="mt-1 space-y-1.5">
          {[
            ["Ana Ruiz", "Panel", "Tue 10:00"],
            ["Sam Okoro", "Technical", "Thu 14:30"],
            ["Maya Chen", "Intro call", "Fri 09:00"],
          ].map(([n, k, d]) => (
            <li key={n} className="flex items-center gap-2">
              <Avatar name={n} />
              <span>
                {n} <span className="text-muted">· {k}</span>
              </span>
              <span className="ml-auto text-muted">{d}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-line p-2 text-[0.625rem]">
        <p className="text-[0.6875rem] font-semibold">Needs attention</p>
        <p className="mt-1">
          <span className="text-app-negative">●</span> Jon Bell&apos;s offer
          expires Friday
        </p>
      </div>
    </div>
    <div className="flex justify-around border-t border-line bg-background pb-5 pt-2 text-[0.5625rem] text-muted">
      <span className="font-semibold text-app-brand">Overview</span>
      <span>Pipeline</span>
      <span>Interviews</span>
      <span>Ask</span>
    </div>
  </PhoneFrame>
);
