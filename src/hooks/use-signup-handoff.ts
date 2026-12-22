"use client";

import { useSyncExternalStore } from "react";

/**
 * Hand-off from the Prescreen hero's "Prescreen my video" button to the
 * full sign-up form in the closing band (`PreScreenSignup`): each press bumps
 * `n`, so the form focuses its first field and records `placement: "hero"`.
 */
let n = 0;
const listeners = new Set<() => void>();

export function requestSignup() {
  n += 1;
  listeners.forEach((l) => l());
}

export function useSignupRequests(): number {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => n,
    () => 0,
  );
}
