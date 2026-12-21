"use client";

import { useSyncExternalStore } from "react";

/**
 * The video link a creator pasted in the Pre-Screen hero, handed to the full
 * sign-up form in the closing band (`PreScreenSignup`), which prefills it and
 * takes focus. `n` counts hand-offs, so pasting the same link twice still
 * moves focus again.
 */
type Pasted = { url: string; n: number };

let state: Pasted = { url: "", n: 0 };
const listeners = new Set<() => void>();

export function setPastedVideo(url: string) {
  state = { url, n: state.n + 1 };
  listeners.forEach((l) => l());
}

export function usePastedVideo(): Pasted {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
}
