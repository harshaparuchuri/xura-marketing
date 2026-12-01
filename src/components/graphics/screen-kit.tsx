import type { ReactNode } from "react";

/**
 * Screen kit — shared building blocks for coded product-screen replicas
 * (ADR 2026-12-01, groundwork). Every screen is drawn at a fixed design size
 * in rem and wrapped by the caller in `common/screen-fit.tsx` → `ScreenFit`,
 * so it scales like an image and never reflows on phones.
 *
 * Standard sizes: desktop 40 × 25rem or 50 × 31.25rem (16:10); phone 18 × 37rem.
 *
 * - `BrowserWindow` — desktop app window: traffic lights, breadcrumb, Ask Xura,
 *   optional left menu (full, or collapsed to an icon rail)
 * - `PhoneFrame`    — realistic phone shell (rim, island, status bar, home bar)
 * - `ChatBubble`    — one chat message: `you`, `xura` or `peer`
 * - `Avatar`        — initials disc
 *
 * Server components, decorative (`aria-hidden` on the outer frames).
 */

/* ----------------------------------------------------------- Desktop */

export type MenuItem = { label: string; icon: string };

export const BrowserWindow = ({
  crumb,
  title,
  children,
  menu,
  active,
  collapsed = false,
  size = "md",
  action,
}: {
  /** Breadcrumb root, e.g. "Apps" or "Workflows". */
  crumb: string;
  title: string;
  children: ReactNode;
  menu?: readonly MenuItem[];
  active?: string;
  collapsed?: boolean;
  /** md = 40 × 25rem, lg = 50 × 31.25rem. */
  size?: "md" | "lg";
  /** Replaces the Ask Xura pill on the right of the title bar. */
  action?: ReactNode;
}) => (
  <div
    aria-hidden
    className={`flex flex-col overflow-hidden rounded-2xl bg-line-soft text-foreground shadow-product ${size === "lg" ? "h-[31.25rem] w-[50rem]" : "h-[25rem] w-[40rem]"}`}
  >
    <div className="flex items-center gap-3 px-4 py-2.5 text-xs">
      <span className="flex gap-1">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
      </span>
      <span className="ml-2 text-muted">← {crumb} /</span>
      <span className="font-semibold">{title}</span>
      <span className="ml-auto">
        {action ?? (
          <span className="rounded-full border border-app-brand-soft bg-background px-2.5 py-0.5 text-[0.6875rem] font-medium text-app-brand">
            ✦ Ask Xura
          </span>
        )}
      </span>
    </div>
    <div
      className={`grid min-h-0 flex-1 gap-1.5 px-1.5 pb-1.5 ${!menu ? "grid-cols-1" : collapsed ? "grid-cols-[2rem_1fr]" : "grid-cols-[6.5rem_1fr]"}`}
    >
      {menu ? (
        <ul
          className={`space-y-0.5 pt-1 text-[0.6875rem] ${collapsed ? "text-center" : ""}`}
        >
          {menu.map((m) => (
            <li
              key={m.label}
              className={`rounded-md py-1.5 ${collapsed ? "" : "px-2.5"} ${m.label === active ? "bg-line font-medium" : "text-muted"}`}
            >
              {collapsed ? m.icon : m.label}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="min-h-0 overflow-hidden rounded-xl bg-background p-4">
        {children}
      </div>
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

/* ----------------------------------------------------------- Chat */

/** One chat message. `you` = the person (dark, right); `xura` = Xura (outlined, left, labelled); `peer` = a colleague. */
export const ChatBubble = ({
  from,
  children,
  name,
  note,
  className = "",
}: {
  from: "you" | "xura" | "peer";
  children: ReactNode;
  /** Peer's name, shown above the bubble. */
  name?: string;
  /** Small muted line inside the bubble, e.g. "Question 2 of 4". */
  note?: string;
  className?: string;
}) =>
  from === "you" ? (
    <p
      className={`ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3 py-2 text-background ${className}`}
    >
      {children}
    </p>
  ) : (
    <div className={`space-y-1 ${className}`}>
      <p
        className={`text-[0.625rem] font-medium ${from === "xura" ? "text-app-brand" : "text-muted"}`}
      >
        {from === "xura" ? "✦ Xura" : name}
      </p>
      <p
        className={`w-fit max-w-[90%] rounded-2xl rounded-bl-sm px-3 py-2 ${from === "xura" ? "border border-line" : "bg-line-soft"}`}
      >
        {children}
        {note ? (
          <span className="mt-0.5 block text-[0.625rem] text-muted">
            {note}
          </span>
        ) : null}
      </p>
    </div>
  );

/** Initials disc. */
export const Avatar = ({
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
