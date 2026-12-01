"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { hasDeck } from "@/components/common/orb-menu";

/**
 * useDeckAutoOpen — fires `onFire` once per visit, 20 s after the visit
 * started (start time in sessionStorage, so the count carries across pages).
 * Shared by the desktop orb (`AiHelpAgent`) and the phone bar
 * (`MobileDeckPrompt`); each passes the media query it owns, so only one of
 * them ever fires. Never fires on /trial or /privacy, for a visitor who
 * already has the deck, or after the prompt was shown or dismissed this visit
 * (`markDeckPromptDone`). Waits while the cookie banner is on screen.
 */

const AUTO_OPEN_MS = 20_000;
const RETRY_MS = 3_000;
const SKIP = ["/trial", "/privacy"];
const SESSION_START = "xura-visit-start";
const SESSION_DONE = "xura-deck-auto-done";

const session = {
  get: (k: string): string | null => {
    try {
      return window.sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      window.sessionStorage.setItem(k, v);
    } catch {
      // Storage blocked: the prompt may repeat per page load; harmless.
    }
  },
};

/** Call when the visitor opens or dismisses the deck prompt themselves. */
export const markDeckPromptDone = () => session.set(SESSION_DONE, "1");

const cookieBannerOpen = () =>
  Boolean(
    document.querySelector(
      'section[aria-label="Cookie consent"][aria-hidden="false"]',
    ),
  );

export const useDeckAutoOpen = (media: string, onFire: () => void) => {
  const pathname = usePathname();
  const fire = useRef(onFire);
  useEffect(() => {
    fire.current = onFire;
  }, [onFire]);

  useEffect(() => {
    if (SKIP.some((p) => pathname.startsWith(p))) return;
    if (!window.matchMedia(media).matches) return;
    if (session.get(SESSION_DONE) || hasDeck()) return;
    const now = Date.now();
    const start = Number(session.get(SESSION_START)) || now;
    session.set(SESSION_START, String(start));
    let t = 0;
    const attempt = () => {
      if (session.get(SESSION_DONE) || hasDeck()) return;
      if (cookieBannerOpen()) {
        t = window.setTimeout(attempt, RETRY_MS);
        return;
      }
      markDeckPromptDone();
      fire.current();
    };
    t = window.setTimeout(attempt, Math.max(0, AUTO_OPEN_MS - (now - start)));
    return () => window.clearTimeout(t);
  }, [pathname, media]);
};
