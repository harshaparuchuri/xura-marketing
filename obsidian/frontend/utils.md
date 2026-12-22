---
tags: [frontend, stable]
updated: 2026-05-21
---

# Catalog — Utilities

Pure helper functions in `src/utils/` (no side effects, unless noted).

## `is-bot.ts`

`isBot(): Promise<boolean>` — **server-only**. Reads the `user-agent` header,
returns `true` for crawlers/audit tools. Used to skip heavy animation for bots.
See [[seo-metadata]].

## `scroll-to.ts`

`scrollTo(id?, immediate?)` — programmatic scroll to an element id (string) or a
numeric position. Integrates with the Lenis [[smooth-scroll|scroll store]];
temporarily disables scroll state during the animation. Has `//if lenis` guards so
the Lenis dependency can be stripped if smooth scroll is removed.

## `math.ts`

| Function | Purpose |
|----------|---------|
| `transformRange(value, min, max, newMin, newMax)` | remap a value between ranges (clamped) |
| `lerp(start, end, t)` | linear interpolation |
| `debounce(...)` | debounce helper (used by `useWindowSize`) |

## `lvh.ts`

CSS-string builders for viewport-height units with fallbacks
(`vh` → `lvh` → `calc(var(--vh) …)`): `heightLvh`, `minHeightLvh`, `marginTopLvh`,
`marginBottomLvh`. Solves mobile-browser viewport-height inconsistencies.

## `animation/coords.ts`

Element-coordinate helpers — `getElementCoords`, `getScrollCoordsFromElement` —
used internally by the scroll/animation system. Marked `@ts-nocheck`. `#do-not-modify`

## `seo/generate-page-metadata.ts`

`generateMetadata(props?)` — shared page-`Metadata` builder. `generateViewport()`
— the `Viewport` export (carries `themeColor`). See [[seo-metadata]].

## `seo/structured-data.ts`

`getSiteStructuredData()` — builds the `Organization` + `WebSite` JSON-LD graph
rendered by the root layout. See [[seo-metadata]].

## Adding a util

Keep utilities **pure** and side-effect-free (server-only ones like `isBot` are the
exception — note it clearly). Group by domain under `utils/<domain>/`.

## Related

[[hooks]] · [[seo-metadata]] · [[smooth-scroll]]

## `lib/signup-receipt.ts` — added 2026-12-23
`saveReceipt({ full, id })`, `rawReceipt()`, `parseReceipt(raw)`: hands the Prescreen sign-up outcome to `/waitlist` through sessionStorage. No email or other personal data.

## `lib/lead-sheet.ts` — added 2026-12-01
The site's only lead channel (static export, no server). `SHEETS_URL` (public Google Apps Script Web App), `sendToSheet(payload)` (GET image beacon + no-cors `keepalive` POST, fire-and-forget; the POST survives the page unloading), `SHEET_SEND_GRACE_MS` (400 ms — wait this long after sending before a download or navigation), `emailError(value)` (required + well formed; any domain accepted since 2026-12-01). Used by `TrialForm` and `OrbMenu`; always include `source` and `stage` in the payload. Deck leads (`source: "capabilities-deck"`) land in the sheet's `Deck Downloads` tab, the rest in the first tab — see [[lead-sheet]]. **2026-12-21:** `fetchCreatorSlots()` reads `?action=slots` (`{ data: { taken, cap } }`, checked with zod, 6 s timeout) for the Prescreen counter; `null` on any failure, so callers show no number.

## `lib/standalone-pages.ts` — added 2026-12-20
`STANDALONE_PATHS` and `isStandalonePage(pathname)`: pages with their own brand and no Xura site widgets. Currently `/pulse/creators` and `/prescreen` (with its tester and guides). `STANDALONE_MARKER` (`data-standalone-page`): set on a standalone view's wrapper; `SiteWidgets` also hides when it is in the DOM.

## `youtube.ts` — added 2026-12-21

Client-side YouTube link checks for the Prescreen sign-up (the team opens every link by hand, so this only catches typos).

| Function | Purpose |
|----------|---------|
| `youtubeVideoId(url)` | the 11-character id from watch, `youtu.be`, `shorts/`, `live/` and `embed/` links (scheme optional); `null` otherwise (channel pages, other sites) |
| `youtubeUrlError(url)` | form message, `""` when fine |
| `youtubeWatchUrl(url)` | a clean `https://www.youtube.com/watch?v=<id>` for the lead sheet |
| `youtubeChannelUrl(value)` | a clean channel URL from `@handle`, `youtube.com/@handle`, `/channel/UC…`, `/c/…` or `/user/…`; `null` for video links, other sites, junk |
| `youtubeChannelError(value)` | form message for the (required) channel field |
