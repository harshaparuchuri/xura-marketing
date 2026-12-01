"use client";

import { animated, useTransition } from "@react-spring/web";
import Link from "next/link";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import { TALK_URL } from "@/components/common/cta-pair";
import { DECK_FORM, ORB_MENU } from "@/data/deck";
import { trackEvent } from "@/lib/analytics";
import { businessEmailError, sendToSheet } from "@/lib/lead-sheet";
import { siteConfig } from "@/lib/site";

/**
 * OrbMenu — the small panel the floating orb (`AiHelpAgent`) opens: "Get our
 * capabilities deck" or "Talk to the team". The deck sits behind a short email
 * form (soft gate, ADR 2026-12-01): the lead goes to the leads Google Sheet via
 * `lib/lead-sheet.ts` (`source: "capabilities-deck"`), then View / Download
 * links to `siteConfig.deckUrl` appear. A returning visitor who already gave an
 * email skips the form (remembered in localStorage, best-effort).
 *
 * Accessible dialog: focus moves in on open and back to the orb on close;
 * Escape and an outside click close it. Spring-animated (no CSS keyframes).
 */

type View = "menu" | "form" | "done";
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
  const [view, setView] = useState<View>("menu");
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
    setView("menu");
    setError("");
    const t = window.setTimeout(
      () =>
        panelRef.current
          ?.querySelector<HTMLElement>("button, a, input")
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

  // Move focus into the new view when it changes.
  useEffect(() => {
    if (open)
      panelRef.current?.querySelector<HTMLElement>("input, button, a")?.focus();
  }, [view, open]);

  const openDeck = () => {
    trackEvent("deck_open_form");
    setView(readSaved() ? "done" : "form");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = businessEmailError(email);
    if (msg) {
      setError(msg);
      return;
    }
    // Honeypot filled → a bot. Show success, send nothing.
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
    }
    setView("done");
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
          className="pointer-events-auto absolute bottom-[4.75rem] right-0 w-80 origin-bottom-right rounded-2xl border border-line bg-background p-5 text-foreground shadow-product"
          style={{
            opacity: style.opacity,
            transform: style.y.to(
              (y) => `translate3d(0, ${y}px, 0) scale(${style.scale.get()})`,
            ),
          }}
        >
          {view === "menu" ? (
            <>
              <p id={titleId} className="text-sm font-medium">
                {ORB_MENU.greeting}
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={openDeck}
                    className="w-full rounded-xl border border-line p-3 text-left transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-foreground"
                  >
                    <span className="block text-sm font-medium">
                      {ORB_MENU.deck.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {ORB_MENU.deck.body}
                    </span>
                  </button>
                </li>
                <li>
                  <Link
                    href={TALK_URL}
                    onClick={onClose}
                    className="block rounded-xl border border-line p-3 transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-foreground"
                  >
                    <span className="block text-sm font-medium">
                      {ORB_MENU.talk.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {ORB_MENU.talk.body}
                    </span>
                  </Link>
                </li>
              </ul>
            </>
          ) : null}

          {view === "form" ? (
            <form onSubmit={submit} noValidate>
              <p id={titleId} className="text-sm font-medium">
                {DECK_FORM.heading}
              </p>
              <p className="mt-1 text-xs text-muted">{DECK_FORM.lead}</p>
              <div className="mt-4 space-y-2.5">
                <label className="block text-xs">
                  Work email
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${titleId}-err` : undefined}
                    className={`mt-1 ${field}`}
                  />
                </label>
                {error ? (
                  <p
                    id={`${titleId}-err`}
                    className="text-xs text-app-negative"
                  >
                    {error}
                  </p>
                ) : null}
                <div className="grid grid-cols-2 gap-2">
                  <label className="block text-xs">
                    Name <span className="text-muted">(optional)</span>
                    <input
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`mt-1 ${field}`}
                    />
                  </label>
                  <label className="block text-xs">
                    Company <span className="text-muted">(optional)</span>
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
                className="mt-4 w-full rounded-full bg-foreground py-2.5 text-sm font-medium text-background transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-85"
              >
                {DECK_FORM.submit}
              </button>
              <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted">
                {DECK_FORM.privacy}{" "}
                <Link href="/privacy" className="underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </p>
              <button
                type="button"
                onClick={() => setView("menu")}
                className="mt-2 text-xs text-muted underline-offset-2 hover:underline"
              >
                ← Back
              </button>
            </form>
          ) : null}

          {view === "done" ? (
            <>
              <p id={titleId} className="text-sm font-medium">
                {DECK_FORM.done.heading}
              </p>
              <p className="mt-1 text-xs text-muted">{DECK_FORM.done.lead}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={siteConfig.deckUrl}
                  target="_blank"
                  rel="noopener"
                  onClick={() => trackEvent("deck_view")}
                  className="rounded-full bg-foreground py-2.5 text-center text-sm font-medium text-background transition-opacity duration-[var(--duration-fast)] ease-entrance hover:opacity-85"
                >
                  {DECK_FORM.done.view}
                </a>
                <a
                  href={siteConfig.deckUrl}
                  download="Xura capabilities.pdf"
                  onClick={() => trackEvent("deck_download")}
                  className="rounded-full border border-line py-2.5 text-center text-sm font-medium transition-colors duration-[var(--duration-fast)] ease-entrance hover:border-foreground"
                >
                  {DECK_FORM.done.download}
                </a>
              </div>
              <Link
                href={TALK_URL}
                onClick={onClose}
                className="mt-3 block text-center text-xs text-muted underline-offset-2 hover:underline"
              >
                {ORB_MENU.talk.title} →
              </Link>
            </>
          ) : null}
        </animated.div>
      ),
  );
};
