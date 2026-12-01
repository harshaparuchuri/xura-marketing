import type { ReactNode } from "react";

import { TeamsMark, WhatsAppMark } from "@/components/graphics/channel-marks";

/**
 * App reach previews for /apps (ADR 2026-12-01): the same Hiring pipeline app
 * re-themed by three brand kits (`AppBrandTile`), and its alerts arriving in
 * Microsoft Teams, WhatsApp and email. Fixed design sizes — wrap in
 * `ScreenFit`. Server components, decorative.
 */

/* ----------------------------------------------------------- Branding */

export type BrandKit = {
  kit: "" | "app-kit-green" | "app-kit-plum";
  company: string;
  initial: string;
  font: string;
};

const FUNNEL = [100, 64, 36, 18, 9] as const;

/** One brand kit applied to the Hiring app's Overview (320 × 280). */
export const AppBrandTile = ({ kit, company, initial, font }: BrandKit) => (
  <div
    aria-hidden
    className={`${kit} flex h-[17.5rem] w-80 flex-col overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product`}
  >
    <div className="flex items-center gap-2 bg-app-brand px-4 py-2.5 text-xs text-background">
      <span className="flex size-5 items-center justify-center rounded-md bg-background text-[0.625rem] font-bold text-app-brand">
        {initial}
      </span>
      <span className="font-semibold">{company}</span>
      <span className="opacity-70">/ Hiring pipeline</span>
    </div>
    <div className="m-2 flex-1 space-y-2 rounded-xl bg-background p-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Overview</p>
        <span className="rounded-md bg-app-brand px-2 py-1 text-[0.625rem] font-medium text-background">
          + Add candidate
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-line p-2">
          <p className="text-[0.5625rem] text-muted">Active candidates</p>
          <p className="text-lg font-bold">11</p>
        </div>
        <div className="rounded-lg border border-line p-2">
          <p className="text-[0.5625rem] text-muted">Offers out</p>
          <p className="text-lg font-bold">1</p>
        </div>
      </div>
      <ul className="space-y-1 rounded-lg border border-line p-2">
        {FUNNEL.map((pct, i) => (
          <li
            key={pct}
            className="h-1.5 overflow-hidden rounded-full bg-line-soft"
          >
            <span
              className={`block h-full rounded-full ${i === 0 ? "bg-app-brand" : "bg-app-brand-mid"}`}
              style={{ width: `${pct}%` }}
            />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-1.5 pt-1 text-[0.625rem] text-muted">
        <span className="size-3 rounded-sm bg-app-brand" />
        <span className="size-3 rounded-sm bg-app-brand-mid" />
        <span className="size-3 rounded-sm bg-app-brand-soft" />
        <span className="ml-auto">Font: {font}</span>
      </div>
    </div>
  </div>
);

/* ----------------------------------------------------------- Alerts */

const Card = ({
  head,
  children,
  tone = "bg-background",
}: {
  head: ReactNode;
  children: ReactNode;
  tone?: string;
}) => (
  <div
    aria-hidden
    className={`flex h-[25rem] w-80 flex-col overflow-hidden rounded-2xl text-foreground shadow-product ${tone}`}
  >
    <div className="flex items-center gap-2 border-b border-line bg-background px-4 py-3 text-xs">
      {head}
    </div>
    <div className="flex-1 p-4">{children}</div>
  </div>
);

/** A Teams channel post from the app (320 × 400). */
export const TeamsAlert = () => (
  <Card
    tone="bg-teams-surface"
    head={
      <>
        <TeamsMark className="size-5" />
        <span className="font-semibold">Hiring</span>
        <span className="text-muted">› General</span>
      </>
    }
  >
    <div className="flex gap-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-app-brand text-xs font-bold text-background">
        X
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs">
          <span className="font-semibold">Xura</span>{" "}
          <span className="text-muted">· Hiring pipeline · 9:02</span>
        </p>
        <div className="mt-2 rounded-lg border-t-4 border-teams-accent bg-background p-3 text-xs">
          <p className="font-semibold">
            Offer stage is the biggest drop this week
          </p>
          <p className="mt-1 leading-relaxed text-muted">
            1 of 2 offers was accepted (50%). Jon Bell&apos;s offer expires
            Friday.
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-2">
            <div>
              <dt className="text-[0.625rem] text-muted">Offers out</dt>
              <dd className="font-bold">1</dd>
            </div>
            <div>
              <dt className="text-[0.625rem] text-muted">Change</dt>
              <dd className="font-bold text-app-negative">−50%</dd>
            </div>
          </dl>
          <div className="mt-3 flex gap-2">
            <span className="rounded-md bg-teams-accent px-3 py-1.5 font-medium text-background">
              Open app
            </span>
            <span className="rounded-md border border-line px-3 py-1.5">
              Ask Xura
            </span>
          </div>
        </div>
        <p className="mt-2 text-[0.625rem] text-muted">
          ↩ 2 replies · Priya S.
        </p>
      </div>
    </div>
  </Card>
);

/** A WhatsApp message from the app with quick replies (320 × 400). */
export const WhatsAppAlert = () => (
  <Card
    tone="bg-[var(--whatsapp-wallpaper)]"
    head={
      <>
        <WhatsAppMark className="size-5" />
        <span className="font-semibold">Xura</span>
        <span className="ml-auto text-[var(--whatsapp-meta)]">online</span>
      </>
    }
  >
    <div className="space-y-2 text-xs">
      <p className="mx-auto w-fit rounded-md bg-background px-2 py-0.5 text-[0.625rem] text-[var(--whatsapp-meta)]">
        TODAY
      </p>
      <div className="max-w-[88%] rounded-lg rounded-tl-none bg-background px-3 py-2 leading-relaxed">
        <p className="font-semibold">Hiring pipeline</p>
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
      <div className="ml-auto w-fit rounded-lg rounded-tr-none bg-[var(--whatsapp-bubble-out)] px-3 py-2">
        Remind interviewers
        <span className="ml-2 text-[0.5625rem] text-[var(--whatsapp-read)]">
          08:16 ✓✓
        </span>
      </div>
      <div className="max-w-[88%] rounded-lg rounded-tl-none bg-background px-3 py-2">
        Done. Reminders sent to Leo and Sam.
        <span className="block text-right text-[0.5625rem] text-[var(--whatsapp-meta)]">
          08:16
        </span>
      </div>
    </div>
  </Card>
);

/** A weekly summary email from the app (320 × 400). */
export const EmailAlert = () => (
  <Card
    head={
      <>
        <span className="flex size-5 items-center justify-center rounded-md bg-foreground text-[0.625rem] text-background">
          ✉
        </span>
        <span className="font-semibold">Inbox</span>
        <span className="ml-auto text-muted">Mon 8:00</span>
      </>
    }
  >
    <div className="text-xs">
      <p className="text-sm font-semibold">Weekly hiring summary</p>
      <p className="mt-1 text-muted">
        From <span className="text-foreground">Xura · Hiring pipeline</span>
      </p>
      <div className="mt-4 rounded-xl border border-line p-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: "Active", v: "11", c: "+22%", t: "text-app-positive" },
            { l: "Offers", v: "1", c: "−50%", t: "text-app-negative" },
            { l: "Interviews", v: "3", c: "No change", t: "text-muted" },
          ].map((n) => (
            <div key={n.l}>
              <p className="text-[0.625rem] text-muted">{n.l}</p>
              <p className="text-lg font-bold">{n.v}</p>
              <p className={`text-[0.625rem] font-semibold ${n.t}`}>{n.c}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 font-semibold">Needs attention</p>
      <ul className="mt-1.5 space-y-1.5">
        <li className="flex gap-2">
          <span className="text-app-negative">●</span>Jon Bell&apos;s offer
          expires Friday
        </li>
        <li className="flex gap-2">
          <span className="text-app-brand">●</span>3 interviews this week
        </li>
      </ul>
      <span className="mt-5 block rounded-lg bg-app-brand py-2 text-center font-medium text-background">
        Open Hiring pipeline
      </span>
    </div>
  </Card>
);
