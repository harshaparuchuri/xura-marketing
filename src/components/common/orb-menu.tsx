"use client";

import { animated, useSpring, useTransition } from "@react-spring/web";
import Image from "next/image";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import { DECK_FORM } from "@/data/deck";
import { trackEvent } from "@/lib/analytics";
import {
  emailError,
  SHEET_SEND_GRACE_MS,
  sendToSheet,
} from "@/lib/lead-sheet";
import { siteConfig } from "@/lib/site";

/**
 * OrbMenu — the panel the floating orb (`AiHelpAgent`) opens: a short form
 * for the capabilities deck (soft gate, ADR 2026-12-01). Submitting sends the
 * lead to the leads Google Sheet via `lib/lead-sheet.ts`
 * (`source: "capabilities-deck"`), downloads `siteConfig.deckUrl` straight
 * away and closes the panel. The last email used is prefilled next time
 * (localStorage, best-effort).
 *
 * `variant="sheet"` renders the same form as a bottom sheet for phones.
 *
 * Accessible dialog: focus moves to the email field on open and back to the
 * trigger on close; Escape and an outside click close it. Spring-animated.
 */

const STORAGE_KEY = "xura-deck-email";

/** Slide thumbnails from the deck (public/assets/deck-preview), back to front, with their fanned offset (rem) and tilt. */
const SLIDES = [
  { src: "/assets/deck-preview/slide-14.webp", x: 4.2, y: 3, r: -10 },
  { src: "/assets/deck-preview/slide-12.webp", x: 2, y: 1.4, r: -5 },
  { src: "/assets/deck-preview/slide-01.webp", x: 0, y: 0, r: 0 },
] as const;

/** True once this browser has submitted the deck form. */
export const hasDeck = (): boolean => readSaved() !== "";

const readSaved = (): string => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
};

const save = (email: string) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, email);
  } catch {
    // Private mode or blocked storage: the form simply shows again next time.
  }
};

const field =
  "w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none transition-colors duration-[var(--duration-fast)] ease-entrance focus:border-foreground";

export const OrbMenu = ({
  open,
  onClose,
  returnFocus,
  variant = "panel",
}: {
  open: boolean;
  onClose: () => void;
  returnFocus: () => void;
  /** `panel` floats above the orb (desktop); `sheet` slides up from the bottom (phones, `MobileDeckPrompt`). */
  variant?: "panel" | "sheet";
}) => {
  const sheet = variant === "sheet";
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  // Slides start stacked and fan out once the panel is open.
  const fan = useSpring({
    t: open ? 1 : 0,
    delay: open ? 120 : 0,
    config: { tension: 170, friction: 22 },
  });
  const titleId = useId();

  // Reset to the menu each time it opens; focus the first control.
  useEffect(() => {
    if (!open) return;
    setError("");
    setEmail((e) => e || readSaved());
    trackEvent("deck_open_form");
    const t = window.setTimeout(
      () =>
        panelRef.current
          ?.querySelector<HTMLElement>("input[type=email]")
          ?.focus(),
      30,
    );
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => {
      onClose();
      returnFocus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        (target as Element).closest?.("[data-orb-trigger], [data-deck-trigger]")
      )
        return;
      onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, onClose, returnFocus]);

  /** Same-origin `download` link: saves the PDF without opening it. */
  const download = () => {
    const a = document.createElement("a");
    a.href = siteConfig.deckUrl;
    a.download = "Xura capabilities.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = emailError(email);
    if (msg) {
      setError(msg);
      return;
    }
    // Honeypot filled → probably a bot: send nothing, but still hand over the
    // PDF in case a person's autofill filled it.
    if (trap) {
      download();
    } else {
      sendToSheet({
        email: email.trim(),
        name: name.trim(),
        company: company.trim(),
        source: "capabilities-deck",
        stage: "deck",
        page: window.location.pathname,
        ts: new Date().toISOString(),
      });
      trackEvent("deck_request", { page: window.location.pathname });
      save(email.trim());
      // Let the lead get out before the download: on some phones (in-app
      // browsers) the PDF opens in place of the page and would cancel it.
      window.setTimeout(download, SHEET_SEND_GRACE_MS);
      trackEvent("deck_download");
    }
    onClose();
    returnFocus();
  };

  const transitions = useTransition(open, {
    from: sheet
      ? { opacity: 1, y: 640, scale: 1 }
      : { opacity: 0, y: 12, scale: 0.97 },
    enter: { opacity: 1, y: 0, scale: 1 },
    leave: sheet
      ? { opacity: 1, y: 640, scale: 1 }
      : { opacity: 0, y: 8, scale: 0.98 },
    config: sheet
      ? { tension: 260, friction: 30 }
      : { tension: 320, friction: 28 },
  });

  return transitions(
    (style, shown) =>
      shown && (
        <animated.div
          ref={panelRef}
          role="dialog"
          aria-modal={sheet}
          aria-labelledby={titleId}
          className={
            sheet
              ? "pointer-events-auto fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto overflow-x-hidden rounded-t-3xl border-t border-line bg-background pb-[env(safe-area-inset-bottom)] text-foreground shadow-product"
              : "pointer-events-auto absolute bottom-[5.75rem] right-0 w-[22rem] origin-bottom-right overflow-hidden rounded-3xl border border-line bg-background text-foreground shadow-product"
          }
          style={{
            opacity: style.opacity,
            transform: style.y.to(
              (y) => `translate3d(0, ${y}px, 0) scale(${style.scale.get()})`,
            ),
          }}
        >
          {/* Deck preview: real slides from the PDF, fanned out when the panel opens. */}
          <div className="relative h-28 overflow-hidden bg-foreground">
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground to-app-brand/45"
            />
            <div
              aria-hidden
              className="absolute -bottom-4 right-[-3rem] h-28 w-52"
            >
              {SLIDES.map((sl, i) => (
                <animated.span
                  key={sl.src}
                  className="absolute bottom-0 right-0 block w-36 overflow-hidden rounded-md shadow-product ring-1 ring-background/15"
                  style={{
                    transformOrigin: "bottom right",
                    transform: fan.t.to(
                      (t) =>
                        `translate3d(${-sl.x * t}rem, ${-sl.y * t}rem, 0) rotate(${sl.r * t}deg)`,
                    ),
                    zIndex: i,
                  }}
                >
                  <Image
                    src={sl.src}
                    alt=""
                    width={720}
                    height={405}
                    sizes="11rem"
                    className="block h-auto w-full"
                  />
                </animated.span>
              ))}
            </div>
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-foreground via-foreground/85 to-transparent"
            />
            <div className="relative z-10 flex h-full flex-col justify-between p-4 text-background">
              <div className="flex items-start justify-between">
                <span className="flex items-center">
                  <ul className="flex gap-1">
                    {DECK_FORM.meta.map((m) => (
                      <li
                        key={m}
                        className="rounded-full bg-background/15 px-2 py-0.5 text-[0.625rem] text-background backdrop-blur-sm"
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    returnFocus();
                  }}
                  aria-label="Close"
                  className="flex size-7 items-center justify-center rounded-full bg-foreground/80 text-sm text-background ring-1 ring-background/20 backdrop-blur-sm transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-foreground"
                >
                  ✕
                </button>
              </div>
              <div className="max-w-[9.5rem]">
                <p
                  id={titleId}
                  className="text-lg font-light leading-tight tracking-tight"
                >
                  {DECK_FORM.heading}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="p-5">
            <ul className="space-y-1.5">
              {DECK_FORM.inside.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2 text-xs leading-4"
                >
                  <span
                    aria-hidden
                    className="flex size-4 shrink-0 items-center justify-center rounded-full bg-line-soft text-[0.5625rem]"
                  >
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5">
              <label className="block">
                <span className="text-xs font-medium">
                  Email ID{" "}
                  <span aria-hidden className="text-app-negative">
                    *
                  </span>
                </span>
                <span className="relative mt-1 block">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted"
                  >
                    @
                  </span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${titleId}-err` : undefined}
                    className={`${field} pl-8 ${error ? "border-app-negative" : ""}`}
                  />
                </span>
              </label>
              {error ? (
                <p id={`${titleId}-err`} className="text-xs text-app-negative">
                  {error}
                </p>
              ) : null}
              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-xs font-medium">Name</span>
                  <input
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`mt-1 ${field}`}
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium">Company</span>
                  <input
                    name="company"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={`mt-1 ${field}`}
                  />
                </label>
              </div>
              {/* Honeypot: hidden from people, tempting to bots. */}
              <input
                type="text"
                name="xr_hp_field"
                tabIndex={-1}
                autoComplete="off"
                data-1p-ignore
                data-lpignore="true"
                aria-hidden
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                className="absolute left-[-9999px] size-px opacity-0"
              />
            </div>

            <button
              type="submit"
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 text-sm font-medium text-background transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-90"
            >
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
              </svg>
              {DECK_FORM.submit}
            </button>
          </form>
        </animated.div>
      ),
  );
};
