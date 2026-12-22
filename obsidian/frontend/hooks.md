---
tags: [frontend, stable]
updated: 2026-05-21
---

# Catalog — Hooks

Custom hooks in `src/hooks/`, grouped by domain.

## `hooks/animation/` — `#do-not-modify`

The hooks powering the [[animation-system]]. Consume them through the spring
components — don't call them directly unless extending the engine.

| Hook | File | Role |
|------|------|------|
| `useInViewRef` | `use-in-view-ref.ts` | IntersectionObserver ref for viewport detection |
| `useDynamicInView` | `use-dynamic-in-view.ts` | in-view detection with dynamic targets |
| `useLoopInView` | `use-loop-in-view.ts` | in-view tied to a render loop |
| `useProgressTrigger` | `use-progress-trigger.ts` | scroll → 0–1 progress (powers `<SpringTrigger>` / `<ProgressTrigger>`); returns `progress` as a `RefObject<number>` — read `.current` |
| `useSpringTrigger` | `use-spring-trigger.ts` | scroll-driven spring logic |
| `useLoop` | `use-render-loop.ts` | subscribes a callback to the shared rAF ticker (`src/lib/animation/ticker.ts`) |
| `useResizeLoop` | `user-resize-loop.ts` | runs a callback when window width changes (via `useLoop`) |

## `hooks/smooth-scroll/`

| Hook | File | Role |
|------|------|------|
| `useScroll` | `use-scroll.ts` | Zustand store for Lenis + scroll state — see [[smooth-scroll]] |

## `hooks/` (root)

| Hook | File | Role |
|------|------|------|
| `useWindowWidth` / `useWindowHeight` / `useWindowSize` | `use-window-size.ts` | SSR-safe window dimensions — all three share **one** debounced (300 ms) `resize` listener via a `useSyncExternalStore` store |
| `useAdaptiveGrid` | `use-adaptive-grid.ts` | Scales the root `<html>` font-size up while the viewport exceeds `baseWidth` — powers `<AdaptiveGrid>`, see [[components/common]] |
| `useInViewport` | `use-in-viewport.ts` | True while an element is on or near screen; `display: none` elements read false. Gate any looping timer or spring on it. |
| `useOrbDock` | `use-orb-dock.ts` | Zustand store publishing a viewport-space target rect. Any section (currently `KnowledgeGraph`) can dock the site-wide `AiHelpAgent` orb into a slot; the orb springs from its bottom-right rest into place while the target is set, and springs back when cleared. |

> [!note] Shared render loop
> Loop-based hooks (`useLoop`, `useResizeLoop`, `useLoopInView`, the trigger
> hooks) all subscribe to the single app-wide ticker in `src/lib/animation/ticker.ts`
> rather than each starting their own `requestAnimationFrame`. See
> [[animation-system]]. The ticker is **not** `#do-not-modify`.

## Adding a hook

Place it under `hooks/<domain>/`. Data-fetching logic belongs in hooks, not in
presentational components. Use [[templates/hook-note]] to document it here.

## Related

[[animation-system]] · [[smooth-scroll]] · [[utils]]

## `useDeckAutoOpen(media, onFire)` — `hooks/use-deck-auto-open.ts` (2026-12-01)
Fires `onFire` once per visit, 7 s after the visit started (sessionStorage `xura-visit-start`, so it counts across pages), only when `media` matches. Skips /trial and /privacy, and visits where the prompt was already shown or dismissed (`xura-deck-auto-done`; set it with `markDeckPromptDone()`). Waits while the cookie banner is visible. Third arg `{ skipPastDownloaders }`: when true, never fires for a browser that already submitted the deck form (`hasDeck()`). `AiHelpAgent` passes it (desktop past downloaders open the deck from the orb); `MobileDeckPrompt` doesn't, so phones offer the deck to everyone, once per visit (2026-12-02). Used by `AiHelpAgent` (desktop) and `MobileDeckPrompt` (phones).

## `useFreeSlots()` / `takeFreeSlot()` — `hooks/use-free-slots.ts` (2026-12-21)
The live Prescreen free-report count, shared by every reader through one `useSyncExternalStore` store: one `fetchCreatorSlots()` per page view. Returns `undefined` while loading, `null` when the sheet can't say (show only the cap then, never a number), else `{ taken, cap, left }`. `takeFreeSlot()` counts a successful sign-up straight away so the hero pill and closing line move at once; the sheet is the truth on the next load. Readers: `FreeSlots`, `CreatorWaitlistForm` (`ask="video"`), `StickyJoin`.

## `useSignupRequests()` / `requestSignup()` — `hooks/use-signup-handoff.ts` (2026-12-21)
Hand-off from the Prescreen hero's "Prescreen my video" button (`HeroCta`) to the full sign-up in the closing band: each press bumps a counter, so `PreScreenSignup` focuses its video-link field and records `placement: "hero"`. Replaced `usePastedVideo` when the hero lost its link field.
