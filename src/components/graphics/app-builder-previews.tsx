import type { ReactNode } from "react";

/**
 * App builder previews — coded replicas of the screens behind each stage of
 * building a Xura app, for the /apps lifecycle sections (ADR 2026-12-01). All share
 * the Hiring pipeline app's data and `app-*` colours so they read as one app
 * across the page (see `HiringAppPreview`). Server components, decorative.
 *
 * - `AppCreateChat`   — describe the app, Xura asks a question with answer chips
 * - `AppSetupPanel`   — data sources, members & access, brand kit
 * - `AppBoardPreview` — the Pipeline page (board) with a record's detail panel
 * - `AppManagePanel`  — a change asked in chat + the version history
 * - `HiringAppMobile` — the same app's Overview in a phone frame
 *
 * Each screen is drawn at a fixed design size; callers wrap it in
 * `ScreenFit` so it scales like an image instead of reflowing.
 */

const Frame = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) => (
  <div
    aria-hidden
    className={`flex h-full flex-col overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product ${className}`}
  >
    <div className="flex items-center gap-3 px-5 py-3 text-sm">
      <span className="text-muted">← Apps /</span>
      <span className="font-semibold">{title}</span>
      <span className="ml-auto rounded-full border border-app-brand-soft bg-background px-3 py-1 text-xs font-medium text-app-brand">
        ✦ Ask Xura
      </span>
    </div>
    <div className="flex-1 px-2 pb-2">
      <div className="h-full rounded-xl bg-background p-5">{children}</div>
    </div>
  </div>
);

/* ----------------------------------------------------------- Create */

const CHIPS = [
  "Applied → Screened → Interviewed → Offer → Hired",
  "Use our ATS stages",
  "Something else",
] as const;

export const AppCreateChat = () => (
  <Frame title="New app">
    <div className="space-y-4 text-sm">
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-4 py-3 text-background">
        A hiring pipeline: candidates by stage, where they drop off, and this
        week&apos;s interviews.
      </p>
      <div className="max-w-[90%] space-y-3">
        <p className="text-xs font-medium text-app-brand">✦ Xura</p>
        <p className="rounded-2xl rounded-bl-sm border border-line px-4 py-3">
          Got it. Which stages does a candidate move through?
          <span className="mt-1 block text-xs text-muted">Question 2 of 4</span>
        </p>
        <ul className="flex flex-wrap gap-2">
          {CHIPS.map((c, i) => (
            <li
              key={c}
              className={`rounded-full px-3 py-1.5 text-xs ${i === 0 ? "bg-app-brand text-background" : "border border-line"}`}
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line p-3">
        <p className="text-xs font-semibold">Plan so far</p>
        <ul className="mt-2 space-y-1 text-xs text-muted">
          <li>✓ Records: Candidates</li>
          <li>✓ Pages: Overview, Pipeline, This week&apos;s interviews</li>
          <li className="text-foreground">… Stages</li>
          <li>○ Who owns each candidate</li>
        </ul>
      </div>
    </div>
  </Frame>
);

/* ----------------------------------------------------------- Set up */

const SOURCES = [
  { name: "Greenhouse", note: "Candidates, stages", on: true },
  { name: "Google Calendar", note: "Interviews", on: true },
  { name: "Slack", note: "Alerts to #hiring", on: false },
] as const;

const MEMBERS = [
  { who: "Priya S.", role: "Owner" },
  { who: "Hiring managers", role: "Can edit" },
  { who: "Leadership", role: "View only" },
] as const;

export const AppSetupPanel = () => (
  <Frame title="Hiring pipeline · Settings">
    <div className="grid gap-4 text-xs grid-cols-2">
      <div className="rounded-xl border border-line p-3">
        <p className="font-semibold">Data</p>
        <ul className="mt-2 space-y-2">
          {SOURCES.map((s) => (
            <li key={s.name} className="flex items-center gap-2">
              <span
                className={`size-2 rounded-full ${s.on ? "bg-app-positive" : "bg-line"}`}
              />
              <span className="font-medium">{s.name}</span>
              <span className="ml-auto text-muted">
                {s.on ? s.note : "Connect"}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line p-3">
        <p className="font-semibold">Members &amp; access</p>
        <ul className="mt-2 space-y-2">
          {MEMBERS.map((m) => (
            <li key={m.who} className="flex items-center gap-2">
              <span className="size-5 rounded-full bg-app-brand-soft" />
              {m.who}
              <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-muted">
                {m.role}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line p-3 col-span-2">
        <div className="flex items-baseline justify-between">
          <p className="font-semibold">Brand</p>
          <p className="text-muted">From your brand kit</p>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="size-6 rounded-md bg-app-brand" />
          <span className="size-6 rounded-md bg-app-brand-mid" />
          <span className="size-6 rounded-md bg-app-brand-soft" />
          <span className="size-6 rounded-md bg-foreground" />
          <span className="ml-3 text-sm font-semibold">Aa</span>
          <span className="text-muted">Inter</span>
          <span className="ml-auto rounded-lg bg-app-brand px-3 py-1.5 font-medium text-background">
            Publish
          </span>
        </div>
      </div>
    </div>
  </Frame>
);

/* ----------------------------------------------------------- Build */

const BOARD = [
  {
    stage: "Screened",
    cards: [
      { n: "Maya Chen", r: "Engineer" },
      { n: "Leo Park", r: "Sales" },
    ],
  },
  {
    stage: "Interviewed",
    cards: [
      { n: "Ana Ruiz", r: "Designer", active: true },
      { n: "Sam Okoro", r: "Engineer" },
    ],
  },
  { stage: "Offer", cards: [{ n: "Jon Bell", r: "Engineer" }] },
] as const;

export const AppBoardPreview = () => (
  <Frame title="Hiring pipeline">
    <div className="grid grid-cols-[1fr_12rem] gap-3 text-xs">
      <div>
        <p className="text-base font-semibold tracking-tight">Pipeline</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {BOARD.map((col) => (
            <div key={col.stage} className="rounded-lg bg-line-soft p-2">
              <p className="flex justify-between gap-1 font-medium">
                {col.stage}
                <span className="text-muted">{col.cards.length}</span>
              </p>
              <ul className="mt-2 space-y-1.5">
                {col.cards.map((c) => (
                  <li
                    key={c.n}
                    className={`rounded-md bg-background p-2 ${"active" in c ? "ring-1 ring-app-brand" : ""}`}
                  >
                    <p className="font-medium">{c.n}</p>
                    <p className="text-muted">{c.r}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-line p-3">
        <p className="text-sm font-semibold">Ana Ruiz</p>
        <p className="text-muted">Designer · Interviewed</p>
        <div className="mt-3 flex gap-1.5">
          <span className="rounded-md bg-app-brand px-2 py-1 text-background">
            Move to Offer
          </span>
          <span className="rounded-md border border-line px-2 py-1">
            Add note
          </span>
        </div>
        <p className="mt-3 font-medium">Timeline</p>
        <ul className="mt-1 space-y-1 border-l border-line pl-2 text-muted">
          <li>Panel interview · Tue</li>
          <li>Screened by Priya · Nov 28</li>
          <li>Applied · Nov 24</li>
        </ul>
      </div>
    </div>
  </Frame>
);

/* ----------------------------------------------------------- Manage */

const VERSIONS = [
  { v: "v4", what: "Added a priority field", when: "Just now", live: true },
  { v: "v3", what: "Offers by team chart", when: "Yesterday" },
  { v: "v2", what: "This week's interviews page", when: "Nov 26" },
  { v: "v1", what: "First published", when: "Nov 24" },
] as const;

export const AppManagePanel = () => (
  <Frame title="Hiring pipeline · Versions">
    <div className="space-y-3 text-xs">
      <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-sm text-background">
        Add a priority field to candidates.
      </p>
      <p className="max-w-[85%] rounded-2xl rounded-bl-sm border border-line px-3 py-2 text-sm">
        Done. Priority (High, Normal, Low) is on every candidate and you can
        filter the list by it. Published as v4.
      </p>
      <ul className="divide-y divide-line rounded-xl border border-line">
        {VERSIONS.map((r) => (
          <li key={r.v} className="flex items-center gap-3 px-3 py-2">
            <span className="w-6 font-mono text-muted">{r.v}</span>
            <span className="font-medium">{r.what}</span>
            <span className="ml-auto text-muted">{r.when}</span>
            {"live" in r ? (
              <span className="rounded-full bg-app-brand px-2 py-0.5 text-background">
                Live
              </span>
            ) : (
              <span className="rounded-full border border-line px-2 py-0.5">
                Restore
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  </Frame>
);

/* ----------------------------------------------------------- Mobile */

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
export const HiringAppMobile = ({ className = "" }: { className?: string }) => (
  <div aria-hidden className={`relative mx-auto w-[18rem] ${className}`}>
    {/* Side buttons: action + volume on the left, power on the right. */}
    <span className="absolute -left-[3px] top-[18%] h-6 w-[3px] rounded-l-sm bg-foreground/80" />
    <span className="absolute -left-[3px] top-[27%] h-10 w-[3px] rounded-l-sm bg-foreground/80" />
    <span className="absolute -left-[3px] top-[37%] h-10 w-[3px] rounded-l-sm bg-foreground/80" />
    <span className="absolute -right-[3px] top-[30%] h-16 w-[3px] rounded-r-sm bg-foreground/80" />
    {/* Titanium rim → black bezel → screen. */}
    <div className="rounded-[3rem] bg-gradient-to-br from-muted via-foreground/70 to-muted p-[3px] shadow-product">
      <div className="rounded-[2.85rem] bg-foreground p-2.5">
        <div className="relative overflow-hidden rounded-[2.35rem] bg-line-soft text-foreground">
          <div className="flex items-center justify-between px-6 pb-1 pt-3 text-[0.6875rem] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 h-6 w-20 -translate-x-1/2 rounded-full bg-foreground" />
            <span className="flex items-center gap-1">
              <span className="flex items-end gap-px">
                <span className="h-1 w-[3px] rounded-[1px] bg-foreground" />
                <span className="h-1.5 w-[3px] rounded-[1px] bg-foreground" />
                <span className="h-2 w-[3px] rounded-[1px] bg-foreground" />
                <span className="h-2.5 w-[3px] rounded-[1px] bg-foreground" />
              </span>
              <span className="text-[0.5625rem]">5G</span>
              <span className="relative ml-0.5 h-2.5 w-5 rounded-[3px] border border-foreground/50 p-px">
                <span className="block h-full w-3/4 rounded-[1px] bg-foreground" />
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 text-xs">
            <span className="text-muted">☰</span>
            <span className="font-semibold">Hiring pipeline</span>
            <span className="ml-auto rounded-full border border-app-brand-soft bg-background px-2 py-0.5 text-[0.625rem] font-medium text-app-brand">
              ✦ Ask
            </span>
          </div>
          <div className="space-y-2.5 rounded-t-xl bg-background p-3">
            <p className="text-base font-semibold tracking-tight">Overview</p>
            <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-line">
              {M_NUMBERS.map((n) => (
                <div
                  key={n.label}
                  className="border-line p-2 not-last:border-r"
                >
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
              <ul className="mt-1 space-y-1">
                <li className="flex justify-between">
                  <span>Ana Ruiz · Panel</span>
                  <span className="text-muted">Tue</span>
                </li>
                <li className="flex justify-between">
                  <span>Sam Okoro · Tech</span>
                  <span className="text-muted">Thu</span>
                </li>
              </ul>
            </div>
            <span className="block rounded-lg bg-app-brand py-1.5 text-center text-[0.6875rem] font-medium text-background">
              + Add candidate
            </span>
          </div>
          <div className="flex justify-around border-t border-line bg-background pb-1 pt-2 text-[0.5625rem] text-muted">
            <span className="font-semibold text-app-brand">Overview</span>
            <span>Pipeline</span>
            <span>Interviews</span>
          </div>
          {/* Home indicator. */}
          <div className="flex justify-center bg-background pb-2 pt-1">
            <span className="h-1 w-24 rounded-full bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  </div>
);
