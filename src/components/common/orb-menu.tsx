"use client";

import { animated, useTransition } from "@react-spring/web";
import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import { XuraLogo } from "@/components/brand/logo";
import { DECK_FORM } from "@/data/deck";
import { trackEvent } from "@/lib/analytics";
import { businessEmailError, sendToSheet } from "@/lib/lead-sheet";
import { siteConfig } from "@/lib/site";

/**
 * OrbMenu — the panel the floating orb (`AiHelpAgent`) opens: a short form
 * for the capabilities deck (soft gate, ADR 2026-12-01). Submitting sends the
 * lead to the leads Google Sheet via `lib/lead-sheet.ts`
 * (`source: "capabilities-deck"`), downloads `siteConfig.deckUrl` straight
 * away and closes the panel. The last email used is prefilled next time
 * (localStorage, best-effort).
 *
 * Accessible dialog: focus moves to the email field on open and back to the
 * orb on close; Escape and an outside click close it. Spring-animated.
 */

const STORAGE_KEY = "xura-deck-email";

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
}: {
  open: boolean;
  onClose: () => void;
  returnFocus: () => void;
}) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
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
        (target as Element).closest?.("[data-orb-trigger]")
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
    const msg = businessEmailError(email);
    if (msg) {
      setError(msg);
      return;
    }
    // Honeypot filled → a bot. Close quietly, send nothing.
    if (!trap) {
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
      download();
      trackEvent("deck_download");
    }
    onClose();
    returnFocus();
  };

  const transitions = useTransition(open, {
    from: { opacity: 0, y: 12, scale: 0.97 },
    enter: { opacity: 1, y: 0, scale: 1 },
    leave: { opacity: 0, y: 8, scale: 0.98 },
    config: { tension: 320, friction: 28 },
  });

  return transitions(
    (style, shown) =>
      shown && (
        <animated.div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="pointer-events-auto absolute bottom-[4.75rem] right-0 w-[22rem] origin-bottom-right overflow-hidden rounded-3xl border border-line bg-background text-foreground shadow-product"
          style={{
            opacity: style.opacity,
            transform: style.y.to(
              (y) => `translate3d(0, ${y}px, 0) scale(${style.scale.get()})`,
            ),
          }}
        >
          {/* Deck cover preview, echoing slide 1 of the PDF. */}
          <div className="relative h-36 overflow-hidden">
            <Image
              src="/assets/photos/hero-team-onsite.webp"
              alt=""
              fill
              sizes="22rem"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/70 to-foreground/30" />
            <div className="relative flex h-full flex-col justify-between p-4 text-background">
              <div className="flex items-start justify-between">
                <span className="flex items-center">
                  <XuraLogo markOnly className="[&_img]:size-6" />
                  <ul className="ml-2 flex gap-1">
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
                  className="flex size-7 items-center justify-center rounded-full bg-background/15 text-sm text-background transition-colors duration-[var(--duration-fast)] ease-entrance hover:bg-background/30"
                >
                  ✕
                </button>
              </div>
              <div>
                <p className="text-[0.6875rem] font-medium uppercase tracking-wider text-background/70">
                  {DECK_FORM.eyebrow}
                </p>
                <p
                  id={titleId}
                  className="mt-1 text-lg font-light leading-tight tracking-tight"
                >
                  {DECK_FORM.heading}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="p-5">
            <ul className="space-y-1.5">
              {DECK_FORM.inside.map((t) => (
                <li key={t} className="flex items-center gap-2 text-xs">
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
                <span className="text-xs font-medium">Work email</span>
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
                  <span className="text-xs font-medium">
                    Name{" "}
                    <span className="font-normal text-muted">· optional</span>
                  </span>
                  <input
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`mt-1 ${field}`}
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium">
                    Company{" "}
                    <span className="font-normal text-muted">· optional</span>
                  </span>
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
                name="website"
                tabIndex={-1}
                autoComplete="off"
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
            <p className="mt-3 text-center text-[0.6875rem] leading-relaxed text-muted">
              {DECK_FORM.privacy}{" "}
              <Link href="/privacy" className="underline underline-offset-2">
                privacy policy
              </Link>
              .
            </p>
          </form>
        </animated.div>
      ),
  );
};
