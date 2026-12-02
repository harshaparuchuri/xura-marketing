"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * useDeckAutoOpen — fires `onFire` once per visit, 7 s after the visit
 * started (start time in sessionStorage, so the count carries across pages).
 * Shared by the desktop orb (`AiHelpAgent`) and the phone bar
 * (`MobileDeckPrompt`); each passes the media query it owns, so only one of
 * them ever fires. Can fire on any page except /trial and /privacy, but once
 * per visit: never again after it was shown or dismissed this visit
 * (`markDeckPromptDone`). Visitors who already downloaded the deck still get
 * it on each new visit (owner, 2026-12-02). Waits while the cookie banner is
 * on screen.
 */

const AUTO_OPEN_MS = 7_000;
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
    if (session.get(SESSION_DONE)) return;
    const now = Date.now();
    const start = Number(session.get(SESSION_START)) || now;
    session.set(SESSION_START, String(start));
    let t = 0;
    const attempt = () => {
      if (session.get(SESSION_DONE)) return;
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
