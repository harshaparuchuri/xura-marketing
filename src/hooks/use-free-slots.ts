"use client";

import { useSyncExternalStore } from "react";

import { type CreatorSlots, fetchCreatorSlots } from "@/lib/lead-sheet";

/**
 * Live free-report count for the Pre-Screen page, shared by every reader
 * (hero kicker, closing band, form): one request per page view, then each
 * successful sign-up takes one slot locally so the number moves at once.
 *
 * `undefined` while loading, `null` when the sheet can't say (show no number
 * then), else `{ taken, cap, left }`.
 */
type State = CreatorSlots | null | undefined;

let state: State = undefined;
let started = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function start() {
  if (started) return;
  started = true;
  void fetchCreatorSlots().then((s) => {
    state = s;
    emit();
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => listeners.delete(listener);
}

/** Count one sign-up against the cap straight away (the sheet catches up on the next load). */
export function takeFreeSlot() {
  if (!state) return;
  const taken = Math.min(state.cap, state.taken + 1);
  state = { ...state, taken, left: state.cap - taken };
  emit();
}

export function useFreeSlots(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => undefined,
  );
}
