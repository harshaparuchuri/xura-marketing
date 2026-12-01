import { WhatsAppMark } from "@/components/graphics/channel-marks";
import {
  Avatar,
  BrowserWindow,
  ChatBubble,
  PhoneFrame,
} from "@/components/graphics/screen-kit";

/**
 * Workflow previews — coded screens for the /workflows lifecycle (ADR
 * 2026-12-01), all on the same "Deviation to CAPA" workflow as
 * `FlowBuilderPreview`. Desktop screens 40 × 25rem or 50 × 31.25rem; phone in
 * `PhoneFrame`. Wrap in `ScreenFit`. Server components, decorative.
 *
 * - `WfCreateChat`     — describe the workflow; Xura drafts the steps beside it
 * - `WfSetupPanel`     — trigger, approvers, notifications, guardrails, test run
 * - `WfRunPreview`     — one run: step timeline + the AI step's draft with sources
 * - `WfApprovalsInbox` — desktop approvals inbox with the CAPA draft open
 * - `WfApprovalPhone`  — the same approval on WhatsApp
 * - `WfHistoryPanel`   — run history with a failed step retried, and versions
 */

const MENU = [
  { label: "Canvas", icon: "◇" },
  { label: "Runs", icon: "▶" },
  { label: "Approvals", icon: "✓" },
  { label: "Settings", icon: "⚙" },
] as const;

const KIND_TONE: Record<string, string> = {
  Trigger: "bg-line-soft",
  Data: "bg-line-soft",
  "AI step": "bg-app-brand-soft text-app-brand",
  Condition: "bg-line-soft",
  Approval: "bg-foreground text-background",
  Action: "bg-line-soft",
};

const Kind = ({ k }: { k: string }) => (
  <span
    className={`w-16 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-[0.5625rem] ${KIND_TONE[k]}`}
  >
    {k}
  </span>
);

/* ----------------------------------------------------------- Create */

const DRAFT = [
  { k: "Trigger", t: "Deviation raised in QMS" },
  { k: "Data", t: "Batch record from MES, results from LIMS" },
  { k: "AI step", t: "Compare with past deviations, draft root cause" },
  { k: "Condition", t: "Severity is critical?" },
  { k: "Approval", t: "QA head approves the CAPA" },
  { k: "Action", t: "Create CAPA in QMS, alert shift lead" },
] as const;

export const WfCreateChat = () => (
  <div
    aria-hidden
    className="flex h-[25rem] w-[40rem] overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product"
  >
    <div className="flex w-[21rem] flex-col bg-background p-4 text-xs">
      <p className="text-[0.6875rem] font-semibold text-muted">New workflow</p>
      <div className="mt-3 flex-1 space-y-3">
        <ChatBubble from="you">
          When a deviation is raised, pull the batch record, work out the likely
          root cause and get QA to approve a CAPA.
        </ChatBubble>
        <ChatBubble from="xura">
          I&apos;ve drafted six steps. Should minor deviations also go to QA, or
          just alert the shift lead?
        </ChatBubble>
        <ChatBubble from="you">
          Minor ones just alert the shift lead on WhatsApp.
        </ChatBubble>
        <ChatBubble from="xura" note="Branch added · 2 questions left">
          Done. Who approves when the QA head is away?
        </ChatBubble>
      </div>
      <p className="rounded-xl border border-line px-3 py-2 text-muted">
        Reply to Xura…
      </p>
    </div>
    <div className="flex-1 p-4 text-[0.6875rem]">
      <p className="text-xs font-semibold">Draft workflow</p>
      <p className="text-[0.625rem] text-muted">Deviation to CAPA · 6 steps</p>
      <ol className="mt-3 space-y-1.5">
        {DRAFT.map((d, i) => (
          <li
            key={d.t}
            className="flex items-center gap-2 rounded-lg bg-background p-2"
          >
            <span className="w-3 font-mono text-[0.5625rem] text-muted">
              {i + 1}
            </span>
            <Kind k={d.k} />
            <span className="leading-snug">{d.t}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 rounded-lg border border-dashed border-line p-2 text-[0.625rem] text-app-brand">
        ↳ If minor: alert shift lead on WhatsApp
      </p>
    </div>
  </div>
);

/* ----------------------------------------------------------- Set up */

const Toggle = ({ on }: { on: boolean }) => (
  <span
    className={`flex h-3 w-5 items-center rounded-full p-px ${on ? "justify-end bg-app-brand" : "bg-line"}`}
  >
    <span className="size-2.5 rounded-full bg-background" />
  </span>
);

export const WfSetupPanel = () => (
  <BrowserWindow
    crumb="Workflows"
    title="Deviation to CAPA"
    menu={MENU}
    active="Settings"
  >
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold">Settings</p>
      <span className="flex gap-1.5">
        <span className="rounded-md border border-line px-2.5 py-1 text-[0.6875rem]">
          Test run
        </span>
        <span className="rounded-md bg-app-brand px-2.5 py-1 text-[0.6875rem] font-medium text-background">
          Turn on
        </span>
      </span>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2.5 text-[0.6875rem]">
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Trigger</p>
        <p className="mt-1.5 flex items-center gap-2">
          <span className="rounded bg-line-soft px-1.5 py-0.5 font-mono text-[0.5625rem]">
            Event
          </span>
          Deviation raised in QMS
        </p>
        <p className="mt-1 text-[0.625rem] text-muted">
          Plants: Hyderabad, Vizag · All product lines
        </p>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Approvers</p>
        <ul className="mt-1.5 space-y-1">
          <li className="flex items-center gap-2">
            <Avatar name="Anil Mehta" />
            Dr. Anil Mehta
            <span className="ml-auto text-[0.625rem] text-muted">QA head</span>
          </li>
          <li className="flex items-center gap-2">
            <Avatar name="Sara Iqbal" />
            Sara Iqbal
            <span className="ml-auto text-[0.625rem] text-muted">Backup</span>
          </li>
        </ul>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Notify</p>
        <ul className="mt-1.5 space-y-1.5">
          {[
            ["Approver", "Teams and WhatsApp", true],
            ["Shift lead", "WhatsApp", true],
            ["QA team", "Daily email digest", true],
          ].map(([w, c, on]) => (
            <li key={String(w)} className="flex items-center gap-2">
              {w}
              <span className="text-[0.625rem] text-muted">{c}</span>
              <span className="ml-auto">
                <Toggle on={Boolean(on)} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Guardrails</p>
        <ul className="mt-1.5 space-y-1 text-[0.625rem]">
          <li>✓ Reads MES and LIMS, never writes to them</li>
          <li>✓ Writes only CAPA records in QMS</li>
          <li>✓ Nothing is created without approval</li>
          <li>✓ Pauses after 20 runs in a day</li>
        </ul>
      </div>
    </div>
    <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-line-soft px-3 py-2 text-[0.6875rem]">
      <span className="text-app-positive">●</span>
      <span className="font-medium">Test run passed</span>
      <span className="text-muted">on DEV-0957 · 6 of 6 steps · 48 s</span>
    </div>
    <div className="mt-2 grid grid-cols-2 gap-2.5 text-[0.6875rem]">
      <p className="rounded-lg border border-line px-3 py-2">
        <span className="font-semibold">Escalation</span>{" "}
        <span className="text-muted">
          If not approved in 2 h, ask the backup
        </span>
      </p>
      <p className="rounded-lg border border-line px-3 py-2">
        <span className="font-semibold">Owner</span>{" "}
        <span className="text-muted">
          Quality team · edited by Sara, Nov 30
        </span>
      </p>
    </div>
  </BrowserWindow>
);

/* ----------------------------------------------------------- Run */

const STEPS = [
  { k: "Trigger", t: "DEV-0961 raised · Batch B-2207", s: "done", at: "10:02" },
  { k: "Data", t: "Batch record and 14 test results", s: "done", at: "10:02" },
  {
    k: "AI step",
    t: "Root cause drafted, 3 similar cases",
    s: "done",
    at: "10:03",
  },
  { k: "Condition", t: "Critical: OOS assay result", s: "done", at: "10:03" },
  { k: "Approval", t: "Waiting for Dr. Mehta", s: "wait", at: "12 min" },
  { k: "Action", t: "Create CAPA in QMS", s: "todo", at: "" },
] as const;

export const WfRunPreview = () => (
  <BrowserWindow
    crumb="Workflows"
    title="Deviation to CAPA · Run #142"
    menu={MENU}
    active="Runs"
    collapsed
    action={
      <span className="rounded-full bg-line px-2.5 py-0.5 text-[0.6875rem] font-medium">
        ◷ Waiting for approval
      </span>
    }
  >
    <div className="grid h-full grid-cols-[14rem_1fr] gap-3 text-[0.6875rem]">
      <ol className="space-y-1.5">
        {STEPS.map((st) => (
          <li
            key={st.t}
            className={`flex items-center gap-2 rounded-lg border p-1.5 ${st.s === "wait" ? "border-foreground" : "border-line"} ${st.s === "todo" ? "opacity-50" : ""}`}
          >
            <span
              className={`flex size-4 shrink-0 items-center justify-center rounded-full text-[0.5rem] ${st.s === "done" ? "bg-app-positive text-background" : st.s === "wait" ? "bg-foreground text-background" : "border border-line"}`}
            >
              {st.s === "done" ? "✓" : st.s === "wait" ? "◷" : ""}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[0.5625rem] text-muted">
                {st.k}
              </span>
              <span className="block leading-snug">{st.t}</span>
            </span>
            <span className="text-[0.5625rem] text-muted">{st.at}</span>
          </li>
        ))}
      </ol>
      <div className="rounded-lg border border-line p-3">
        <p className="font-mono text-[0.5625rem] text-app-brand">
          AI step · output
        </p>
        <p className="mt-1 text-xs font-semibold">
          Likely root cause: column degradation on HPLC-04
        </p>
        <p className="mt-1.5 leading-relaxed text-muted">
          Assay for B-2207 read 94.1% (limit 95–105%). The same column gave low
          results on 3 earlier batches; each was closed after the column was
          replaced.
        </p>
        <p className="mt-2.5 font-semibold">Proposed CAPA</p>
        <ul className="mt-1 space-y-0.5 text-muted">
          <li>1. Replace HPLC-04 column and re-test B-2207</li>
          <li>2. Add column hours to the weekly checklist</li>
          <li>3. Owner: Ravi K. · Due Dec 15</li>
        </ul>
        <p className="mt-2.5 font-semibold">Sources</p>
        <div className="mt-1 flex flex-wrap gap-1">
          {[
            "DEV-0912",
            "DEV-0874",
            "DEV-0833",
            "LIMS · B-2207",
            "MES · B-2207",
          ].map((s) => (
            <span
              key={s}
              className="rounded-full border border-line px-1.5 py-0.5 text-[0.5625rem]"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  </BrowserWindow>
);

/* ----------------------------------------------------------- Approve */

const PENDING = [
  {
    wf: "Deviation to CAPA",
    what: "CAPA for DEV-0961",
    age: "12 min",
    open: true,
  },
  { wf: "Monthly sales review", what: "November review deck", age: "1 h" },
  { wf: "Renewal risk", what: "Save plan · Apex Pharma", age: "3 h" },
  { wf: "Weekly leadership update", what: "Week 48 update", age: "Yesterday" },
] as const;

export const WfApprovalsInbox = () => (
  <BrowserWindow crumb="Workflows" title="Approvals" size="lg">
    <div className="grid h-full grid-cols-[16rem_1fr] gap-4 text-xs">
      <div>
        <p className="text-sm font-semibold">Waiting for you</p>
        <ul className="mt-2 space-y-1.5">
          {PENDING.map((p) => (
            <li
              key={p.what}
              className={`rounded-lg border p-2.5 ${"open" in p ? "border-foreground" : "border-line"}`}
            >
              <span className="flex justify-between text-[0.625rem] text-muted">
                {p.wf}
                <span>{p.age}</span>
              </span>
              <span className="mt-0.5 block font-medium">{p.what}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[0.625rem] text-muted">
          Approved this week: 23 · Edited before approving: 6
        </p>
      </div>
      <div className="flex flex-col rounded-lg border border-line p-4">
        <p className="font-mono text-[0.625rem] text-muted">
          Deviation to CAPA · Run #142
        </p>
        <p className="mt-1 text-base font-semibold">CAPA for DEV-0961</p>
        <p className="mt-1 text-muted">
          Batch B-2207 · Assay out of specification · Critical
        </p>
        <div className="mt-3 space-y-2 rounded-lg bg-line-soft p-3">
          <p className="font-semibold">Root cause</p>
          <p className="leading-relaxed">
            Column degradation on HPLC-04, seen on 3 earlier batches.
          </p>
          <p className="font-semibold">Actions</p>
          <ul className="space-y-1">
            <li className="flex items-center gap-2">
              <span className="flex size-3 items-center justify-center rounded-sm bg-app-brand text-[0.5rem] text-background">
                ✓
              </span>
              Replace HPLC-04 column and re-test B-2207
            </li>
            <li className="flex items-center gap-2">
              <span className="flex size-3 items-center justify-center rounded-sm bg-app-brand text-[0.5rem] text-background">
                ✓
              </span>
              Add column hours to the weekly checklist
            </li>
          </ul>
          <p className="text-muted">Owner Ravi K. · Due Dec 15</p>
        </div>
        <p className="mt-3 font-semibold">Evidence</p>
        <ul className="mt-1 divide-y divide-line rounded-lg border border-line text-[0.6875rem]">
          {[
            [
              "DEV-0912",
              "Assay low on HPLC-04 · closed after column change",
              "Oct 2",
            ],
            ["DEV-0874", "Assay low on HPLC-04 · same column lot", "Aug 19"],
            ["DEV-0833", "Drift on HPLC-04 · column replaced", "Jul 7"],
          ].map(([id, t, d]) => (
            <li key={id} className="flex gap-2 px-2.5 py-1.5">
              <span className="font-mono text-muted">{id}</span>
              {t}
              <span className="ml-auto text-muted">{d}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex gap-2 pt-3">
          <span className="rounded-md bg-app-brand px-3 py-1.5 font-medium text-background">
            Approve and create CAPA
          </span>
          <span className="rounded-md border border-line px-3 py-1.5">
            Edit
          </span>
          <span className="rounded-md border border-line px-3 py-1.5">
            Send back
          </span>
          <span className="ml-auto self-center text-[0.625rem] text-muted">
            5 sources
          </span>
        </div>
      </div>
    </div>
  </BrowserWindow>
);

export const WfApprovalPhone = () => (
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
        TODAY
      </p>
      <div className="max-w-[90%] rounded-lg rounded-tl-none bg-background px-2.5 py-1.5 leading-relaxed">
        <span className="block font-semibold">
          CAPA ready for your approval
        </span>
        DEV-0961 · Batch B-2207 · Critical
        <span className="mt-1 block">
          Likely cause: column degradation on HPLC-04 (seen on 3 earlier
          batches). Replace the column, re-test, add column hours to the weekly
          checklist. Owner Ravi K., due Dec 15.
        </span>
        <span className="block text-right text-[0.5625rem] text-[var(--whatsapp-meta)]">
          10:03
        </span>
      </div>
      <div className="grid max-w-[90%] gap-1">
        {["Approve", "Edit in Xura", "Send back"].map((b) => (
          <span
            key={b}
            className="rounded-lg bg-background py-1.5 text-center font-medium text-[var(--whatsapp-action)]"
          >
            {b}
          </span>
        ))}
      </div>
      <div className="ml-auto w-fit rounded-lg rounded-tr-none bg-[var(--whatsapp-bubble-out)] px-2.5 py-1.5">
        Approve
        <span className="ml-2 text-[0.5625rem] text-[var(--whatsapp-read)]">
          10:15 ✓✓
        </span>
      </div>
      <div className="max-w-[88%] rounded-lg rounded-tl-none bg-background px-2.5 py-1.5">
        Approved. CAPA-0341 created in QMS and assigned to Ravi K. The shift
        lead has been told.
        <span className="block text-right text-[0.5625rem] text-[var(--whatsapp-meta)]">
          10:15
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2 bg-background px-3 pb-6 pt-2">
      <p className="flex-1 rounded-full border border-line px-3 py-1.5 text-[0.625rem] text-[var(--whatsapp-meta)]">
        Message
      </p>
      <span className="flex size-6 items-center justify-center rounded-full bg-[var(--whatsapp-action)] text-[0.625rem] text-background">
        ➤
      </span>
    </div>
  </PhoneFrame>
);

/* ----------------------------------------------------------- Manage */

const RUNS = [
  { id: "#142", on: "DEV-0961", took: "—", status: "Waiting" },
  { id: "#141", on: "DEV-0960", took: "1 h 4 m", status: "Completed" },
  { id: "#140", on: "DEV-0958", took: "22 m", status: "Retried" },
  { id: "#139", on: "DEV-0957", took: "3 m", status: "Minor · alerted" },
  { id: "#138", on: "DEV-0955", took: "2 h 10 m", status: "Completed" },
] as const;

const STATUS_TONE: Record<string, string> = {
  Waiting: "bg-foreground text-background",
  Completed: "text-app-positive",
  Retried: "text-app-negative",
  "Minor · alerted": "text-muted",
};

export const WfHistoryPanel = () => (
  <BrowserWindow
    crumb="Workflows"
    title="Deviation to CAPA"
    menu={MENU}
    active="Runs"
  >
    <div className="flex items-center gap-2">
      <p className="text-sm font-semibold">Runs</p>
      <span className="rounded-full bg-line-soft px-2 py-0.5 text-[0.625rem]">
        v3 · live
      </span>
      <span className="ml-auto text-[0.625rem] text-muted">
        This month: 31 runs · median 41 m to CAPA
      </span>
    </div>
    <table className="mt-2.5 w-full text-left text-[0.6875rem]">
      <thead className="text-[0.625rem] text-muted">
        <tr className="border-b border-line">
          <th className="py-1 font-normal">Run</th>
          <th className="py-1 font-normal">Deviation</th>
          <th className="py-1 font-normal">Took</th>
          <th className="py-1 text-right font-normal">Status</th>
        </tr>
      </thead>
      <tbody>
        {RUNS.map((r) => (
          <tr key={r.id} className="border-b border-line">
            <td className="py-1.5 font-mono">{r.id}</td>
            <td>{r.on}</td>
            <td className="text-muted">{r.took}</td>
            <td className="text-right">
              <span
                className={`rounded-full px-2 py-0.5 text-[0.625rem] font-medium ${STATUS_TONE[r.status]}`}
              >
                {r.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className="mt-2.5 grid grid-cols-2 gap-2.5 text-[0.6875rem]">
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Run #140 · retried</p>
        <ul className="mt-1 space-y-0.5 text-[0.625rem]">
          <li className="text-app-negative">✕ Data: LIMS timed out at 09:12</li>
          <li className="text-muted">↻ Retried automatically at 09:17</li>
          <li className="text-app-positive">✓ Completed, CAPA-0338 created</li>
        </ul>
      </div>
      <div className="rounded-lg border border-line p-2.5">
        <p className="font-semibold">Versions</p>
        <ul className="mt-1 space-y-0.5 text-[0.625rem]">
          <li>
            <span className="font-mono text-muted">v3</span> Backup approver
            added · Live
          </li>
          <li>
            <span className="font-mono text-muted">v2</span> Minor deviations go
            to shift lead
          </li>
          <li>
            <span className="font-mono text-muted">v1</span> First version · Nov
            10
          </li>
        </ul>
      </div>
    </div>
  </BrowserWindow>
);
