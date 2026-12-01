import { PhoneFrame } from "@/components/graphics/screen-kit";
import {
  SlackMark,
  TeamsMark,
  WhatsAppMark,
} from "@/components/graphics/channel-marks";

/**
 * App reach previews for /apps (ADR 2026-12-01): the Hiring pipeline app
 * re-themed by three brand kits (`AppBrandTile`, 30 × 18.75rem, 16:10), and its
 * alerts arriving in Microsoft Teams, WhatsApp, email and Slack, each drawn inside the
 * real-proportion `PhoneFrame` (18 × 37rem). Wrap in `ScreenFit`. Server
 * components, decorative.
 */

/* ----------------------------------------------------------- Branding */

export type BrandKit = {
  kit: "" | "app-kit-green" | "app-kit-plum";
  company: string;
  initial: string;
  font: string;
};

const FUNNEL = [
  { s: "Applied", n: 11, pct: 100 },
  { s: "Screened", n: 7, pct: 64 },
  { s: "Interviewed", n: 4, pct: 36 },
  { s: "Offer", n: 2, pct: 18 },
  { s: "Hired", n: 1, pct: 9 },
] as const;

/** One brand kit applied to the Hiring app's Overview. */
export const AppBrandTile = ({ kit, company, initial }: BrandKit) => (
  <div
    aria-hidden
    className={`${kit} flex h-[18.75rem] w-[30rem] flex-col overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product`}
  >
    <div className="flex items-center gap-2 bg-app-brand px-4 py-2 text-xs text-background">
      <span className="flex size-5 items-center justify-center rounded-md bg-background text-[0.625rem] font-bold text-app-brand">
        {initial}
      </span>
      <span className="font-semibold">{company}</span>
      <span className="opacity-70">/ Apps / Hiring pipeline</span>
      <span className="ml-auto rounded-full bg-background/20 px-2 py-0.5 text-[0.625rem]">
        ✦ Ask Xura
      </span>
    </div>
    <div className="grid min-h-0 flex-1 grid-cols-[5.5rem_1fr] gap-1.5 p-1.5">
      <ul className="space-y-0.5 pt-1 text-[0.625rem]">
        <li className="rounded-md bg-app-brand-soft px-2 py-1 font-medium text-app-brand">
          Overview
        </li>
        <li className="px-2 py-1 text-muted">Pipeline</li>
        <li className="px-2 py-1 text-muted">Interviews</li>
      </ul>
      <div className="space-y-2 rounded-xl bg-background p-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Overview</p>
          <span className="rounded-md bg-app-brand px-2 py-1 text-[0.625rem] font-medium text-background">
            + Add candidate
          </span>
        </div>
        <div className="grid grid-cols-3 overflow-hidden rounded-lg border border-line">
          {[
            ["Active candidates", "11", "+22.2%", "text-app-positive"],
            ["Offers out", "1", "−50%", "text-app-negative"],
            ["Interviews in 7 days", "3", "No change", "text-muted"],
          ].map(([l, v, c, t]) => (
            <div key={l} className="border-line p-2 not-last:border-r">
              <p className="text-[0.5625rem] text-muted">{l}</p>
              <p className="text-base font-bold">{v}</p>
              <p className={`text-[0.5625rem] font-semibold ${t}`}>{c}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-line p-2">
          <p className="text-[0.625rem] font-semibold">
            Where candidates drop off
          </p>
          <ul className="mt-1 space-y-1">
            {FUNNEL.map((f, i) => (
              <li
                key={f.s}
                className="grid grid-cols-[4rem_1fr_1rem] items-center gap-1.5 text-[0.5625rem]"
              >
                <span>{f.s}</span>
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
        </div>
      </div>
    </div>
  </div>
);

/* ----------------------------------------------------------- Alerts */

/** Teams mobile: the #hiring channel with posts from the app. */
export const TeamsAlert = () => (
  <PhoneFrame screen="bg-teams-surface">
    <div className="flex items-center gap-2 border-b border-line bg-background px-4 py-2 text-xs">
      <TeamsMark className="size-5" />
      <span>
        <span className="block font-semibold">Hiring</span>
        <span className="text-[0.625rem] text-muted">General · 13 members</span>
      </span>
    </div>
    <div className="min-h-0 flex-1 space-y-3 overflow-hidden p-3 text-[0.6875rem]">
      <div className="flex gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-line text-[0.5rem] font-semibold">
          DK
        </span>
        <p className="rounded-lg bg-background px-2.5 py-1.5">
          <span className="block text-[0.625rem] text-muted">
            Dan K. · 8:47
          </span>
          Do we still have budget for a 2nd designer?
        </p>
      </div>
      <div className="flex gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-app-brand text-[0.5625rem] font-bold text-background">
          X
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.625rem] text-muted">
            <span className="font-semibold text-foreground">Xura</span> · Hiring
            pipeline · 9:02
          </p>
          <div className="mt-1 rounded-lg border-t-4 border-teams-accent bg-background p-2.5">
            <p className="font-semibold">
              Offer stage is the biggest drop this week
            </p>
            <p className="mt-1 leading-relaxed text-muted">
              1 of 2 offers accepted (50%). Jon Bell&apos;s offer expires
              Friday.
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-1 border-t border-line pt-1.5">
              <div>
                <dt className="text-[0.5625rem] text-muted">Offers out</dt>
                <dd className="font-bold">1</dd>
              </div>
              <div>
                <dt className="text-[0.5625rem] text-muted">Change</dt>
                <dd className="font-bold text-app-negative">−50%</dd>
              </div>
            </dl>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded-md bg-teams-accent px-2.5 py-1 font-medium text-background">
                Open app
              </span>
              <span className="rounded-md border border-line px-2.5 py-1">
                Ask Xura
              </span>
            </div>
          </div>
          <p className="mt-1.5 text-[0.625rem] text-teams-accent">
            ↩ 2 replies from Priya, Dan
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-app-brand text-[0.5625rem] font-bold text-background">
          X
        </span>
        <div className="min-w-0 flex-1 rounded-lg border-t-4 border-teams-accent bg-background p-2.5">
          <p className="text-[0.625rem] text-muted">Xura · 9:30</p>
          <p className="font-semibold">3 interviews this week</p>
          <p className="text-muted">
            Ana Ruiz Tue · Sam Okoro Thu · Maya Chen Fri
          </p>
        </div>
      </div>
    </div>
    <div className="bg-background px-3 pb-6 pt-2">
      <p className="rounded-full border border-line px-3 py-1.5 text-[0.625rem] text-muted">
        Reply in General
      </p>
    </div>
  </PhoneFrame>
);

/** WhatsApp: a message from the app with quick replies. */
export const WhatsAppAlert = () => (
  <PhoneFrame screen="bg-[var(--whatsapp-wallpaper)]">
    <div className="flex items-center gap-2 bg-background px-4 py-2 text-xs">
      <span className="text-[var(--whatsapp-action)]">‹</span>
      <WhatsAppMark className="size-6" />
      <span>
        <span className="block font-semibold">Xura</span>
        <span className="text-[0.625rem] text-[var(--whatsapp-meta)]">
          Business account
        </span>
      </span>
    </div>
    <div className="min-h-0 flex-1 space-y-2 overflow-hidden p-3 text-[0.6875rem]">
      <p className="mx-auto w-fit rounded-md bg-background px-2 py-0.5 text-[0.5625rem] text-[var(--whatsapp-meta)]">
        YESTERDAY
      </p>
      <div className="max-w-[85%] rounded-lg rounded-tl-none bg-background px-2.5 py-1.5">
        Maya Chen moved to Interviewed. Intro call Fri 09:00.
        <span className="block text-right text-[0.5625rem] text-[var(--whatsapp-meta)]">
          17:40
        </span>
      </div>
      <p className="mx-auto w-fit rounded-md bg-background px-2 py-0.5 text-[0.5625rem] text-[var(--whatsapp-meta)]">
        TODAY
      </p>
      <div className="max-w-[88%] rounded-lg rounded-tl-none bg-background px-2.5 py-1.5 leading-relaxed">
        <span className="block font-semibold">Hiring pipeline</span>
        Ana Ruiz&apos;s panel interview is tomorrow at 10:00. 2 of 3
        interviewers haven&apos;t sent scorecards from the last round.
        <span className="block text-right text-[0.5625rem] text-[var(--whatsapp-meta)]">
          08:15
        </span>
      </div>
      <div className="grid max-w-[88%] gap-1">
        <span className="rounded-lg bg-background py-1.5 text-center font-medium text-[var(--whatsapp-action)]">
          Remind interviewers
        </span>
        <span className="rounded-lg bg-background py-1.5 text-center font-medium text-[var(--whatsapp-action)]">
          Open in app
        </span>
      </div>
      <div className="ml-auto w-fit rounded-lg rounded-tr-none bg-[var(--whatsapp-bubble-out)] px-2.5 py-1.5">
        Remind interviewers
        <span className="ml-2 text-[0.5625rem] text-[var(--whatsapp-read)]">
          08:16 ✓✓
        </span>
      </div>
      <div className="max-w-[85%] rounded-lg rounded-tl-none bg-background px-2.5 py-1.5">
        Done. Reminders sent to Leo and Sam.
        <span className="block text-right text-[0.5625rem] text-[var(--whatsapp-meta)]">
          08:16
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2 bg-background px-3 pb-6 pt-2">
      <p className="flex-1 rounded-full border border-line px-3 py-1.5 text-[0.625rem] text-[var(--whatsapp-meta)]">
        Message
      </p>
      <span className="flex size-6 items-center justify-center rounded-full bg-[var(--whatsapp-action)] text-[0.625rem] text-background">
        🎤
      </span>
    </div>
  </PhoneFrame>
);

const INBOX = [
  {
    from: "Xura · Hiring pipeline",
    sub: "Weekly hiring summary",
    pre: "11 active, 1 offer out, 3 interviews…",
    t: "8:00",
    unread: true,
  },
  {
    from: "Xura · Hiring pipeline",
    sub: "Offer expires Friday",
    pre: "Jon Bell's offer for Engineer…",
    t: "Sun",
    unread: true,
  },
  {
    from: "Priya Shah",
    sub: "Re: Designer shortlist",
    pre: "Looks good, let's book Ana for…",
    t: "Sat",
  },
  {
    from: "Xura · Renewals desk",
    sub: "4 renewals due this month",
    pre: "Health dropped on 1 account…",
    t: "Fri",
  },
] as const;

/** Mail app: inbox with the app's emails, the weekly summary open on top. */
export const EmailAlert = () => (
  <PhoneFrame screen="bg-background">
    <div className="flex items-center justify-between px-4 py-2 text-xs">
      <span className="text-app-brand">‹ Inbox</span>
      <span className="text-muted">1 of 2</span>
    </div>
    <div className="min-h-0 flex-1 overflow-hidden px-4 text-[0.6875rem]">
      <p className="text-sm font-semibold">Weekly hiring summary</p>
      <div className="mt-2 flex items-center gap-2 border-b border-line pb-2">
        <span className="flex size-7 items-center justify-center rounded-full bg-app-brand text-[0.625rem] font-bold text-background">
          X
        </span>
        <span>
          <span className="block font-semibold">Xura · Hiring pipeline</span>
          <span className="text-[0.625rem] text-muted">
            to Priya · Mon 8:00
          </span>
        </span>
      </div>
      <p className="mt-2.5 leading-relaxed">
        Here&apos;s how hiring moved last week.
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-line p-2">
        {[
          ["Active", "11", "+22%", "text-app-positive"],
          ["Offers", "1", "−50%", "text-app-negative"],
          ["Interviews", "3", "No change", "text-muted"],
        ].map(([l, v, c, t]) => (
          <div key={l}>
            <p className="text-[0.5625rem] text-muted">{l}</p>
            <p className="text-base font-bold">{v}</p>
            <p className={`text-[0.5625rem] font-semibold ${t}`}>{c}</p>
          </div>
        ))}
      </div>
      <p className="mt-2.5 font-semibold">Needs attention</p>
      <ul className="mt-1 space-y-1">
        <li>
          <span className="text-app-negative">●</span> Jon Bell&apos;s offer
          expires Friday
        </li>
        <li>
          <span className="text-app-brand">●</span> 2 scorecards missing for Ana
          Ruiz
        </li>
      </ul>
      <span className="mt-3 block rounded-lg bg-app-brand py-2 text-center font-medium text-background">
        Open Hiring pipeline
      </span>
      <p className="mt-4 text-[0.625rem] font-semibold uppercase tracking-wide text-muted">
        Earlier
      </p>
      <ul className="mt-1 divide-y divide-line">
        {INBOX.slice(1).map((m) => (
          <li key={m.sub} className="py-1.5">
            <span className="flex justify-between">
              <span className={"unread" in m ? "font-semibold" : ""}>
                {m.from}
              </span>
              <span className="text-[0.5625rem] text-muted">{m.t}</span>
            </span>
            <span className="block">{m.sub}</span>
            <span className="block truncate text-[0.625rem] text-muted">
              {m.pre}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </PhoneFrame>
);

/** Slack: an app alert in #hiring with a thread. */
export const SlackAlert = () => (
  <PhoneFrame screen="bg-background">
    <div className="flex items-center gap-2 bg-slack-header px-4 py-2 text-xs text-background">
      <SlackMark className="size-5 rounded bg-background p-0.5" />
      <span>
        <span className="block font-semibold"># hiring</span>
        <span className="text-[0.625rem] opacity-70">13 members</span>
      </span>
    </div>
    <div className="min-h-0 flex-1 space-y-3 overflow-hidden p-3 text-[0.6875rem]">
      <div className="flex gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-app-brand text-[0.625rem] font-bold text-background">
          X
        </span>
        <div className="min-w-0 flex-1">
          <p>
            <span className="font-semibold">Xura</span>{" "}
            <span className="rounded bg-line-soft px-1 text-[0.5625rem] text-muted">
              APP
            </span>{" "}
            <span className="text-[0.625rem] text-muted">9:02 AM</span>
          </p>
          <p className="mt-0.5 leading-relaxed">
            <span className="font-semibold">
              Offer stage is the biggest drop this week.
            </span>{" "}
            1 of 2 offers accepted (50%). Jon Bell&apos;s offer expires Friday.
          </p>
          <div className="mt-1.5 border-l-4 border-app-brand pl-2">
            <p className="font-medium">Hiring pipeline · Overview</p>
            <p className="text-muted">Offers out 1 · −50% vs last week</p>
          </div>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-md border border-line px-2.5 py-1 font-medium">
              Open app
            </span>
            <span className="rounded-md border border-line px-2.5 py-1">
              Ask Xura
            </span>
          </div>
          <p className="mt-1.5 text-[0.625rem] font-medium text-slack-link">
            2 replies · Last reply 9:14 AM
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-line text-[0.625rem] font-semibold">
          PS
        </span>
        <div>
          <p>
            <span className="font-semibold">Priya Shah</span>{" "}
            <span className="text-[0.625rem] text-muted">9:20 AM</span>
          </p>
          <p>Calling Jon today. @Xura what did he ask for in the last round?</p>
        </div>
      </div>
      <div className="flex gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-app-brand text-[0.625rem] font-bold text-background">
          X
        </span>
        <div>
          <p>
            <span className="font-semibold">Xura</span>{" "}
            <span className="text-[0.625rem] text-muted">9:20 AM</span>
          </p>
          <p className="leading-relaxed">
            A remote start in January and a sign-on bonus. Both are in the
            interview notes from Nov 28.
          </p>
        </div>
      </div>
    </div>
    <div className="px-3 pb-6 pt-2">
      <p className="rounded-lg border border-line px-3 py-1.5 text-[0.625rem] text-muted">
        Message #hiring
      </p>
    </div>
  </PhoneFrame>
);
