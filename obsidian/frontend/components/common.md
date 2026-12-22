---
tags: [frontend, stable]
updated: 2026-10-18
---

# Catalog — Common Components

Files in `src/components/common/` — shared infrastructure that may depend on
providers. Conventions: [[component-conventions]].

## Cookie consent — EU/UK only (`cookie-banner.tsx` + `google-analytics.tsx`)

**2026-11-04.** Replaces the old `Cookie/` system (no longer in the repo). No
third-party library. Region comes from the browser timezone (static site, no
server geolocation): `CONSENT_REGION_TZ` = every `Europe/*` zone plus
EU/EEA Atlantic islands. Deliberately broad, but VPNs and travel can fool it.

| Export | Role |
|------|------|
| `GoogleAnalytics` (`google-analytics.tsx`) | Inline `<head>` script defining `window.xuraLoadAnalytics()` (injects gtag.js once). Loads GA when the stored choice is `"granted"`, or when there's no choice and the timezone is outside `CONSENT_REGION_TZ`. Never loads on `"denied"`. Renders nothing without `NEXT_PUBLIC_GA_ID`. |
| `CONSENT_KEY` | localStorage `"xura-analytics-consent"` — `"granted"` \| `"denied"`; absent = undecided. |
| `CONSENT_REGION_TZ` | Timezone regex for the consent region. |
| `CookieBanner` (client) | Auto-opens only for undecided EU/UK-timezone visitors. "Cookie settings" / "We use cookies to analyze site traffic. Learn more" (→ `/privacy#cookies`). "Allow all" → `granted` + load GA; "Allow necessary" → `denied`, reload if GA was running. Spring slide-up. Mounted in `app/layout.tsx`. |
| `CookieSettingsButton` | Footer "Cookie settings" (Company column) — reopens the banner for anyone, so non-EU visitors can opt out too. |

Verified on the static export (2026-11-04): Europe/Berlin and Europe/London
show the banner and load no GA until "Allow all"; Asia/Kolkata and
America/New_York load GA with no banner, and opting out via the footer stops
it after reload. See ADR-0031.

## Grid — adaptive scaling (`grid/`)

The **adaptive scaling grid** keeps a rem-based layout proportional across every
viewport by scaling the root (`<html>`) font-size. Design in `rem` once, and the
whole UI scales as one unit. Lives in `src/components/common/grid/`.

| File | Role |
|------|------|
| `grid.config.ts` | Breakpoints + `FONT_BASE` — the single source of truth for the grid |
| `adaptive-grid.tsx` | `<AdaptiveGrid>` client component — drives the scale-up, renders `null` |
| `index.ts` | Barrel exports — `AdaptiveGrid`, `GRID_BREAKPOINTS`, … |

**How it works** — two halves cover the whole viewport range:

- **Scale down** (viewport ≤ 1440px) — `vw`-based `html { font-size }` media
  queries in `globals.css`. At each breakpoint's design base width the root
  font-size resolves to 16px; between breakpoints it tracks the viewport.
- **Scale up** (viewport > 1440px) — the `<AdaptiveGrid>` component sets an
  inline `html` font-size at runtime via [[hooks|`useAdaptiveGrid`]], so the
  design keeps growing on large displays. Root layout mounts it with `coef={1}`
  for fully proportional scale-up, so 1440–1920px laptops (previously in a
  shrink-valley) and 4K desktops both grow from a 16px root.

The `globals.css` media queries and `grid.config.ts` describe the same
breakpoints — **keep them in sync** (formula: `font-size = 16 * 100 / baseWidth vw`).

**Mounting** — the root layout renders `<AdaptiveGrid />` inside `ScrollLayout`:
```tsx
import { AdaptiveGrid } from "@/components/common/grid";
```
Mount it once. Props: `baseWidth` (defaults to the largest breakpoint) and
`coef` (0–1 scale-up damping, default `0.6666`; root layout overrides to `1`).

> [!note]
> This replaced a `styled-components`-based scaling system that was dropped into
> `common/` — see [[decisions-log]] ADR-0008. `styled-components` is **not** a
> project dependency; the scale-down CSS lives in `globals.css` per [[design-system]].

## ShotCrop — `shot-crop.tsx`

Server component. Shows one region of a product screenshot: `crop={{x,y,w,h}}`
in fractions (0–1) of the source image (default 2880×1800, the captures in
`public/assets/product/`). The wrapper takes the crop's aspect ratio; the `next/image`
is scaled and offset inside it with inline `%` styles (computed, not tokens).
No chrome, no motion — callers add rings/shadows and wrap it in `Inview` /
`SpringTrigger`. Used by the product "stages" in `HowItWorks`, `Agents`,
`Outputs`. (Replaced the short-lived `ProductShot` browser-frame component,
removed 2026-10-04 — plain framed screenshots were rejected as too flat.)

## ReducedMotion — `reduced-motion.tsx`

`<ReducedMotion>` — a client leaf that calls react-spring's `useReducedMotion()`.
It watches the `prefers-reduced-motion` media query and toggles react-spring's
global `skipAnimation`, so every spring — and `spring-text-engine` — jumps to its
end state instead of animating. Renders `null`; mounted once in the root layout.
See [[animation-system]] and [[seo-metadata]].

## GoogleAnalytics — `google-analytics.tsx`

Server component rendered inside `<head>` in `app/layout.tsx`, so GA4
(gtag.js) ships in the static `<head>` of every page as plain `<script>` tags
— not `next/script`, which defers injection into the body. Reads
`NEXT_PUBLIC_GA_ID` from `publicEnv` (validated as `G-…`); renders nothing when
unset, so dev/preview builds don't track.

## AnalyticsEvents — `analytics-events.tsx`

Client leaf in `app/layout.tsx` (renders nothing) that sends GA4 events through
`trackEvent` in `src/lib/analytics.ts`. That helper is a no-op until gtag has
loaded, so consent rules carry over. Never send personal data in event params.

| Event | Fires when | Params |
|---|---|---|
| `generate_lead` | Demo form details submitted (`trial-form.tsx`) | `form` |
| `demo_booked` | Calendly booking confirmed (`trial-form.tsx`) | none |
| `cta_click` | Click to `siteConfig.demoUrl` or the app signup URL | `cta` (`demo`/`signup`), `location`, `page` |
| `sign_in_click` | Click to `app.xuralabs.com` without `tab=signup` | `location`, `page` |
| `whatsapp_click` | Click to `wa.me` / `whatsapp.com` | `location`, `page` |
| `pricing_view` | `/pricing` opened, including client-side navigation | none |

Links are classified by destination in one delegated listener, so new CTAs need
no wiring. Sign-ups complete on the app domain, so `cta_click` with
`cta=signup` measures intent, not completed sign-ups.

## Skeleton loaders

Three skeleton components for `loading` states of async-data components — every
async component must mirror its final layout with one of these
(see [[component-conventions]]).

| Component | File | For |
|-----------|------|-----|
| `<SkeletonImage>` | `skeleton-image.tsx` | image placeholders |
| `<SkeletonLoader>` | `skeleton-loader.tsx` | generic block placeholders |
| `<SkeletonVideo>` | `skeleton-video.tsx` | video placeholders |

## Breadcrumbs — `breadcrumbs.tsx`

Server component. `<Breadcrumbs crumbs={[{ name, path }]} />` renders a
visible `nav[aria-label="Breadcrumb"]` trail (the last crumb has
`aria-current="page"`) and the matching `BreadcrumbList` JSON-LD. Used on
pricing, the industries index and the industry pages. Links have a ≥40px
tap area (`min-h-10`, negative `-my-2` to keep the row compact). `tone="dark"`
(2026-11-15) switches to white text for use over a dark photo hero (industry
pages). See [[seo-checklist]].

## VideoTour — `video-tour.tsx`

Click-to-load YouTube embed (client leaf). Shows the video's YouTube thumbnail
(`next/image`, unoptimised under static export) with a play button; the
`youtube-nocookie.com` iframe mounts only on click, so the YouTube player never
loads with the page. Emits its own `VideoObject` JSON-LD. Props: `videoId`,
`title`, `description`, `uploadDate`, `duration` (ISO 8601), `structuredData`
(default `true`), `className`.
**2026-11-16 (SEO/AEO):** JSON-LD adds `publisher` (→ `#organization`),
`inLanguage`, both thumbnail sizes and a `SeekToAction` (YouTube `&t=`) so
Google can generate key moments. Thumbnail falls back from `maxresdefault` to
`hqdefault` on error and has descriptive alt text. **Only /platform emits the
VideoObject** — home `#tour` and /ai-employees pass `structuredData={false}`
(one watch page per video).
Used in `sections/ai-employees.tsx` as `#tour` ("Meet your AI team", 1:38);
the hero's "Watch the tour" pill links to `/#tour`.

> [!note]
> `components/ui/` (design-system primitives) does not exist yet — create it when
> the first primitive is added. See [[folder-structure]].

## Related

[[component-conventions]] · [[components/animation-springs]]


## `photo-fill.tsx`

**New 2026-11-15.** `PhotoFill({ src, alt, sizes, priority?, focus?, className? })` —
an absolutely positioned wrapper (`.grain-photo`, `overflow-hidden`) with one
sharp `fill` `next/image` and light grain (12%). **Updated 2026-11-16
(ADR-0045):** the blurred lens-falloff copy was removed — it made photos look
smudged. `focus` only sets `--lens-x` / `--lens-y` now. Parent
must be positioned; put text above it with a higher z-index and a dark
gradient span between. Used by `HomeHero`, `PlatformTeam`, `IndustriesTabs`
(cross-fade via `className` opacity) and `Bootcamp`. Not for screenshots.


## `background-video.tsx`

**New 2026-11-15.** `BackgroundVideo({ src, poster, alt, className? })` —
client; an absolute, full-bleed muted looping video (home hero). The poster
(`next/image`, `priority`, carries the alt) always renders; the `<video>`
(`aria-hidden`, `playsInline`, `preload="auto"`) mounts after `window.load`
and is played/paused by `useInViewport`. **Updated 2026-11-16:** optional
`mobileSrc` / `mobilePoster` — phones (below `md`) play the light portrait cut
instead of nothing; wide screens play `src`. No video for reduced motion,
Data Saver or 2G (`navigator.connection`). Phone cut made with
`ffmpeg -vf "crop=608:1080:(iw-608)/2:0,scale=540:960" -an -crf 30 -movflags +faststart`. The home hero's video has grade and grain baked in
(`scripts/render-hero-video.sh`), so it takes no `.grain-photo`; for ungraded
footage, add `.grain-photo` via `className`. Assets in `public/assets/video/`.
**2026-11-16 (LCP):** with `mobilePoster`, the two posters render as one
`<picture>` (`ArtDirectedPoster`, built with `getImageProps`; `<source
media="(min-width: 48rem)">` for desktop) with `loading="eager"` and
`fetchPriority="high"`, so each device downloads only its own poster (two
`priority` `<Image>`s preloaded both).


## `skip-link.tsx`

**New 2026-11-16.** `SkipLink` (client) — first focusable element on every page, mounted in `app/layout.tsx` before `ScrollLayout`. `sr-only` until keyboard focus, then a `pill pill-inverse` fixed top-left. Targets the page's `main h1` (not `<main>`: the nav lives inside each hero, inside `<main>`), giving it `tabindex=-1` and focus so the next Tab continues in the content.


## `cta-pair.tsx`

**New 2026-11-16; revised same day (owner).** `CtaPair({ lead?: "talk" | "bootcamp", bootcampLabel? })` — the site's main CTA, a single `pill pill-inverse pill-lg` (no secondary text link — owner: "we don't need the link button"). `lead="talk"` (default): **"Talk to us →"** to `TALK_URL` = `/trial?talk`, which switches the form heading (`sections/trial-intro.tsx`) and is tracked as GA4 `cta_click` `cta: "talk"`. `lead="bootcamp"`: "Book a 2-day bootcamp →" to `/trial` (`cta: "demo"`, kept for report continuity) — only on the /bootcamp page hero and closing. Used by `CtaBand` and `PageHero` (both take `lead`, default talk), `PlatformHero`, `HomeClosing`, the industry closing and /industries. "Talk to us" is also the header pill, footer pill, 404 link and floating-orb link; home and industry heroes pair it with "See how we deploy" (→ `/deployment`). Bootcamp links remain on the mega-menu bootcamp card, the home bootcamp section and the deployment page's bootcamp step.

## ScreenFit (`common/screen-fit.tsx`) — added 2026-12-01
Client leaf. Renders a coded product screen at a fixed design size (`width`, optional `height`, in **rem**) and scales it uniformly to the container width with a CSS transform, reserving space via `aspect-ratio`. Use it for every product-screen replica so phones show the same composition as desktop rather than a reflow. Omit `height` to use the child's natural height (causes a layout shift on load; prefer a fixed height).

## OrbMenu (`common/orb-menu.tsx`) — added 2026-12-01
Client leaf rendered by `AiHelpAgent` (the floating orb). A spring-animated dialog panel above the orb holding only the capabilities-deck form: a cover preview (three real deck slides from `public/assets/deck-preview/` fanned by a spring, chips, close, title "Get Xura capabilities deck"), three "inside" points, email (required, any domain), name and company (optional), honeypot. Submit sends the lead via `lib/lead-sheet.ts` (`source: "capabilities-deck"`), closes, and downloads `siteConfig.deckUrl` after `SHEET_SEND_GRACE_MS` (so the lead gets out first on phones that open the PDF in place of the page). If the honeypot (`xr_hp_field`, ignored by password managers) is filled, nothing is sent but the PDF still downloads, in case autofill filled it. Props: `open`, `onClose`, `returnFocus`. Escape / outside click / ✕ close; focus goes to the email field and back to the orb. Copy in `data/deck.ts`. Exports `hasDeck()` (true once this browser submitted the form; the saved email also prefills the field). `AiHelpAgent` auto-opens it once per visit after 7 s, except for past downloaders (`useDeckAutoOpen(…, { skipPastDownloaders: true })`); the phone bar shows for everyone (see changelog).

## MobileDeckPrompt (`common/mobile-deck-prompt.tsx`) — added 2026-12-01
Client leaf in the root layout, phones only (`md:hidden`). After 7 s (`useDeckAutoOpen("(max-width: 767.98px)")`) a spring-in bottom bar offers the capabilities deck with a ✕ (dismiss = `markDeckPromptDone()`); tapping opens `OrbMenu variant="sheet"` (bottom sheet, dimmed backdrop). `OrbMenu` now takes `variant: "panel" | "sheet"`.

## SiteWidgets (`common/site-widgets.tsx`) — added 2026-12-20
Client wrapper in the root layout around `AiHelpAgent` and `MobileDeckPrompt`. Renders nothing on standalone pages (`isStandalonePage` by path, or the `data-standalone-page` marker in the DOM), e.g. `/pulse/creators`.


## Brand lockups — `components/brand/`

| Export | Role |
|--------|------|
| `XuraLogo` (`logo.tsx`) | Xura mark (the supplied PNG) + "Xura AI" wordmark; `markOnly` for the mark alone. |
| `PreScreenLogo` (`pre-screen-logo.tsx`) | **Rewritten 2026-12-21 (type only, no icon).** The wordmark "Xura prescreen": "Xura" medium, "prescreen" black lowercase on a scrub bar (`bg-sr-hot` under "pre" with a playhead knob, a faint `currentColor` track under "screen"); screen readers get "Xura Pre-Screen". All sizes in `em`: size it with `text-*`. Needs a `.theme-sr` scope. The old `PreScreenMark` and the route favicon `icon.svg` were removed (the page uses the Xura favicon). |

Brand rules (logo use, colour, type, voice): the "Pre-Screen brand" Design System artifact. See [[decisions-log]].
