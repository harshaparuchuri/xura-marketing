---
tags: [frontend, design-system, stable]
updated: 2026-07-17
---

# Design System — Tailwind v4

Styling uses **Tailwind CSS v4**, configured entirely in CSS. There is **no
`tailwind.config.js`**. ADR: [[decisions-log]] ADR-0004.

## Where config lives

`src/app/globals.css` is the single config file. Extra CSS layers can be split
into `src/style/index.css` and imported.

## Token naming convention

> [!important] This convention is **strict and portable by design**
> It is intended to be identical in every project built from this starter, so an
> agent or developer moving between them can predict a token's name without
> reading the file. Deviating in one project defeats the point. ADR: [[decisions-log]] ADR-0015.

Tokens are organised in **three tiers**. Each tier may only reference the tier
below it, and **no tier may be skipped** — semantic tokens are what make a
re-theme or a rebrand a one-line change instead of a find-and-replace.

| Tier | Grammar | Lives in | Example | Usable in markup? |
|------|---------|----------|---------|-------------------|
| **1 — Primitive** | `--raw-<category>-<name>[-<shade>]` | `:root` | `--raw-color-neutral-950` | ❌ never |
| **2 — Semantic** | `--<role>[-<variant>][-<state>]` | `:root` | `--background`, `--action-primary-hover` | ❌ only via its Tier-2 binding |
| **3 — Component** | `--<tw-namespace>-<component>[-<property>]` | `@theme inline` | `--radius-button` | ✅ `rounded-button` |

Plus the **theme binding**, which is what actually creates the utilities:

```css
@theme inline {
  --color-background: var(--background);   /* --<tw-namespace>-<role>: var(--<role>) */
}
```

### The rules

1. **Only Tier 1 contains literals.** A hex, px, or ms value anywhere else is a bug.
2. **Tier 2 names describe purpose, never appearance.** `--action-primary`, not
   `--blue`. `--surface-raised`, not `--grey-light`. If renaming the colour would
   force renaming the token, the name is wrong.
3. **Tier 2 is the themeable layer.** Dark mode and any runtime theming override
   Tier 2 tokens — never Tier 1, never a `@theme` entry.
4. **Every `@theme inline` entry is exactly `--<namespace>-<role>: var(--<role>)`.**
   No literals, no `calc()`, no skipping to `var(--raw-*)`.
5. **kebab-case, singular, unabbreviated.** `--raw-color-neutral-950`, not
   `--raw-clr-neutrals-950`. State goes last: `--action-primary-hover`.
6. **Tier 3 is rare.** Per ADR-0012 a repeated pattern is a React component, not a
   token set. Reach for a component token only when the same value must be shared
   across components that cannot import each other.

### Why Tier 2 is separate from `@theme`

`@theme inline` **inlines** each `var()` into the generated utility. That is what
makes overriding the Tier 2 token in a `prefers-color-scheme` block cascade into
every `bg-background` on the page. Binding a literal — or a `var(--raw-*)` —
directly in `@theme` freezes the value at build time and silently breaks theming.
The indirection is load-bearing, not ceremony.

### Namespaces that generate utilities

A token only becomes a utility if its prefix is a Tailwind namespace. Verified
against `tailwindcss` v4.3.3:

| Namespace | Generated utilities |
|-----------|--------------------|
| `--color-*` | `bg-*`, `text-*`, `border-*`, … |
| `--spacing-*` | `p-*`, `m-*`, `gap-*`, … |
| `--radius-*` | `rounded-*` |
| `--leading-*` | `leading-*` |
| `--tracking-*` | `tracking-*` |
| `--text-*` | `text-*` (size) |
| `--font-*` | `font-*` |
| `--ease-*` | `ease-*` |
| `--shadow-*` / `--blur-*` / `--animate-*` | `shadow-*` / `blur-*` / `animate-*` |
| `--breakpoint-*` / `--container-*` | `sm:` … / `max-w-*` |

> [!warning] There is **no `--duration-*` namespace** in Tailwind v4
> `--duration-fast` in `@theme` generates nothing and is not even emitted — a
> `duration-fast` class silently does nothing. Durations therefore stay **Tier 2
> only** and are consumed as `duration-[var(--duration-fast)]`. (Guides that list
> `--duration-*` alongside `--ease-*` are wrong for v4; `--ease-*` *is* real.)

If a value's prefix is not in that table, it is not a utility — either pick the
right namespace or use it via `var()` in an arbitrary value.

> [!important] The token rule
> **Never** hardcode hex values, pixel spacing, or named colours in `className` or
> inline styles. If a value doesn't exist as a token, **add it to `globals.css`
> first** — as a Tier 1 primitive plus the Tier 2 semantic token that names its
> purpose — with a comment noting where it came from (e.g. a Figma frame).

## CSS layers

Every custom style goes inside a layer — never outside one:

```css
@layer base {        /* element resets & defaults: h1, p, a … */ }
@layer components {  /* pseudo-elements & 3rd-party overrides only — see below */ }
@layer utilities {   /* single-purpose helpers: .scrollbar-none … */ }
```

## Where a style goes (ADR-0012)

`globals.css` is **not** a place to park component styles — it holds tokens and
base resets and stays a few hundred lines forever. Follow this order; the first
match wins:

| Situation | Goes where |
|-----------|-----------|
| One-off styling | Tailwind utilities in `className` — nothing in CSS |
| Repeated pattern with markup / structure / props | a **React component** in `components/ui/` |
| Repeated *pure-utility* combo, no structure | a Tailwind v4 `@utility` |
| Pseudo-elements, 3rd-party DOM overrides, complex selectors | `@layer components` — the genuine exceptions |
| A new colour / spacing / radius value | a **token** in `:root` + `@theme` |

> [!important] The default answer to "this looks repeated" is a **React
> component**, not a CSS class. An eyebrow label with a `::before` dot is an
> `<Eyebrow>` component — not a `.label-eyebrow` global class. `@layer
> components` is for what utilities and components genuinely *cannot* express.

There are **no CSS Modules** in this project — utilities + components cover
every case (motion is spring-based, so there are no keyframes to co-locate).

## Current theme state

The starter ships a **minimal** theme on purpose — the convention is the
deliverable, not a palette. It defines:

- **Tier 1:** a small neutral ramp (`--raw-color-white`, `--raw-color-neutral-100/900/950`)
  and two durations (`--raw-duration-fast/normal`).
- **Tier 2:** `--background`, `--foreground`, `--duration-fast`, `--duration-normal`,
  with a dark-mode override via `@media (prefers-color-scheme: dark)`.
- **Bindings:** `--color-background`, `--color-foreground`, `--font-sans`,
  plus `--leading-display` (1.1 — the clip floor for [[text-engine]]) and
  `--ease-entrance`.

There is deliberately **no brand palette**. Add one per project as
`--raw-color-brand-*` primitives plus the semantic roles that name their purpose.
The `@layer base/components/utilities` blocks are empty — fill them per project.

**AI employee colours (2026-10-18).** Each built-in AI employee has a function
colour, mirroring `DOMAIN_COLOR` in the Xura app. Tier 1
`--raw-color-violet-500 / orange-600 / amber-500 / teal-600` → Tier 2
`--employee-chief-of-staff / marketing / recruiting / quality`.
`--pulse-yes` (teal-600), `--pulse-maybe` (amber-500), `--pulse-no` (orange-600) are bound in `@theme` as `--color-pulse-*` for the coded Xura Pulse screens (`graphics/pulse-preview.tsx`): keen / unsure / put off. They are not
bound into `@theme`; they're passed as `var(--employee-*)` to `AiOrb`'s
`accent` prop (which sets `--orb-accent`) and used inline for the role label.

**App-preview colours (2026-11-16).** Coded product replicas may use the
product's own colours via `app-brand`, `app-brand-mid`, `app-brand-soft`,
`app-positive`, `app-negative` (Tier 1 `--raw-color-app-green-700 /
red-700` + the blue ramp). Never use them for site chrome.

**Contrast rule for textures.** Dark textures must keep white text ≥ 4.5:1:
`scripts/generate-gradient-textures.py` caps every dark tone at luminance
0.15 and reports the contrast per palette — don't raise `MAX_DARK_L` or add
pale highlights without re-checking.

**Page palettes (2026-11-16).** `--field-{0,1,2}` (dark) and
`--field-light-{0,1,2}` (light haze) hold `url()`s to the current page's
gradient textures; `:root` = blue, `.palette-violet|teal|amber|green` swap
them. Views set the class on their wrapper (home blue, platform violet, apps
teal, deployment amber, industries green). New palette → add it to
`PALETTES` in `scripts/generate-gradient-textures.py`, regenerate, add a
`.palette-*` block.

**Gradient backgrounds (2026-11-16).** Dark bands use `FlowField`, which now
paints a blue-to-ink grain texture (`/assets/textures/field-{0,1,2}.webp`,
regenerate with `scripts/generate-gradient-textures.py`) under the faint
flow pattern.

**Background pattern (2026-11-15).** Dark (and light) bands use `FlowField`,
not gradients: a faint flow diagram on flat ink, faded behind centred content
by `.mask-edges` (`@layer utilities`, radial mask transparent in the middle).

`<FlowField glow />` (2026-12-23) uses `--field-glow` (`field-violet-glow.webp`, violet palette only): one
soft light with the same grain, fading to ink. Use it for a dark section directly above the violet
footer (`/waitlist`), where a normal band would repeat. Made by
`python3 scripts/generate-gradient-textures.py glow`.

**Photo treatment (2026-11-15).** Photos render through `PhotoFill` with
`blur-photo` (Tier 1 `--raw-blur-photo: 2px` → Tier 2 `--photo-blur` →
`@theme --blur-photo`; now 10 px, applied only toward the edges through the
`.mask-lens` radial mask — a uniform blur looked fake) and `.grain-photo` (`@layer utilities`, `::before`
noise at `--photo-grain-opacity`, overlay blend, `z-index: 1`). Change the
look of every photo by editing those two Tier 1 values. Never blur product
screenshots.

**Home redesign utilities (2026-11-14, ADR-0033; home is monochrome since 2026-11-15, ADR-0035 — yellow/sand no longer used there).** `.scrollbar-none` hides the scrollbar on horizontal rails. `.display-light` (hero /
closing, 300 weight, up to 5rem) and `.display-light-md` (section h2s) in
`@layer utilities`, leading ≥ 1.1. `.pill-inverse` (white pill on dark bands)
`.pill-accent` (yellow, for brand-ink bands) and `.pill-lg` (larger hero/CTA pill) in `@layer components` next to `.pill`.
No new colour tokens: dark bands are `bg-foreground text-background` (the owner rejected brand-ink green surfaces; `--brand-ink` is now only for small in-mockup chips), warm bands `bg-band-sand` + `.texture`, the bootcamp panel `bg-accent`.

**Brand-kit themes and Teams colours (2026-12-01).** `--raw-color-kit-{green,plum}-{600,400,200}` feed `.app-kit-green` / `.app-kit-plum`, which re-point `--app-brand`, `--app-brand-mid`, `--app-brand-soft` inside a coded app preview (the /apps Branding section). `--raw-color-teams-{purple,surface}` → `--teams-accent` / `--teams-surface` → `bg-teams-*`, `border-teams-accent`; only for the coded Teams message mockup. `--raw-color-slack-{aubergine,link}` → `--slack-header` / `--slack-link` → `bg-slack-header`, `text-slack-link`; only for the coded Slack mockup.

**WhatsApp UI colours (2026-10-18).** `--raw-color-wa-*` → `--whatsapp-wallpaper
/ bubble-out / action / read / meta`, used only by the coded WhatsApp mockup
in `graphics/channel-scene.tsx` (as arbitrary-value background and text utilities). They copy
WhatsApp's own palette so the mock reads as the real app.

## Motion: springs first, CSS for trivial state

Hard rule #1 stands — **all real motion is spring-based** ([[animation-system]]).
There is one narrow exception, added because wiring a spring for a colour fade on
hover costs a client component and a hook for no benefit. ADR: [[decisions-log]] ADR-0014.

**CSS transitions are allowed only for simple, discrete state changes:**

| Allowed (CSS) | Not allowed (use a spring) |
|---------------|---------------------------|
| `hover:` / `focus-visible:` / `active:` colour, `opacity`, `border-color`, underline | anything scroll-driven |
| Small decorative nudges (an arrow shifting a few px on hover) | enter/reveal animations → `<Inview>` |
| | text animation → [[text-engine]] |
| | layout/size changes, orchestrated or staggered sequences |
| | anything that must be interruptible or physical |

Conditions — all three, or it is a spring:

1. **Token-backed timing.** Duration and easing come from tokens — never raw
   values: `transition-colors duration-[var(--duration-fast)] ease-entrance`.
2. **`transition-*` only.** `@keyframes` remain **banned** outright — an
   animation long enough to need keyframes is long enough to deserve a spring.
3. **Utilities only.** The transition lives in `className`, not in a CSS file.

```tsx
<a className="text-foreground/70 transition-colors duration-[var(--duration-fast)]
              ease-entrance hover:text-foreground">
  Contact
</a>
```

If you are reaching past this list, you want `<Hover>` — see
[[components/animation-springs]].

## Responsive images

`next/image` uses `src/lib/images/loader.js` (ADR-0032). After adding or replacing a
`.webp` in `public/assets/product`, `public/assets/photos` or `public/industries`, run
`node scripts/resize-images.mjs` and commit the `-640` and `-1080` variants. Set an
accurate `sizes` prop, and a `width` close to display size for fixed-size images.

Use `text-duo-ink`, not `text-duo`, for blue text on white or `duo-wash`.

## Typography

Font: **Onest** (`next/font/google`), bound to `--font-onest` → `--font-sans`.
Loaded in `src/app/layout.tsx` and exposed on `<body>` as `--font-onest`.

## Styling rules

- Use utilities in JSX `className`; keep class strings short and readable.
- Extract a repeated pattern to a **React component** — not a `@layer
  components` class. See *Where a style goes* above (ADR-0012).
- Mobile-first responsive: `sm:` / `md:` / `lg:` / `xl:` prefixes.
- Dark mode: `dark:` prefix or token overrides in a `prefers-color-scheme` block.
- No inline `style` except for dynamic values (e.g. spring-animated values).
- Motion is spring-based; CSS `transition-*` only for the narrow hover/focus case
  above — never `@keyframes`.

## Related

[[component-conventions]] · [[animation-system]] · [[new-page]]

## Elevation

`--raw-shadow-lift` → `--elevation-product` → `@theme` `--shadow-product`
(utility `shadow-product`). The lift shadow for framed product screenshots
(`ProductShot`). Semantic name differs from the binding name on purpose — a
`@theme inline` entry `--shadow-product: var(--shadow-product)` would be
self-referential.

## Product stages

Dark product "stages" (HowItWorks, Agents, Outputs) reuse the product's own
login/onboarding look: `bg-brand-ink` (the forest green-950), the `.grain`
utility (static SVG film grain, `soft-light`, defined next to `.texture` in
`globals.css`) and `ArcField` (`graphics/arc-field.tsx`, concentric arcs in
`currentColor`, used at `text-white/10`). Floating UI on a stage is coded, not
screenshotted, and uses `bg-background` + `shadow-product`. Position floating
cards with a wrapper `div` and put `SpringTrigger` inside it — classes on
`SpringTrigger` itself land on its inner animated node, not a positioned box.
Brand logos and people in scenes are real assets, not drawings:
`graphics/channel-marks.tsx` renders the official WhatsApp / Slack / Teams
SVGs from `public/assets/brands/` (CC0, gilbarbara/logos; trademarks used only
to name integrations), and `graphics/avatar.tsx` (`Avatar`, `AvatarStack`,
`XuraAvatar`, `PEOPLE`) renders profile photos from `public/assets/people/`
and the real Xura logo. Avatars carry no default rounding — pass the shape
(`rounded-full` / `rounded-lg`) in `className`.
Stages so far: Features (graph + entity cards), HowItWorks, Recommendations, Agents, Outputs, and the
Channels `ChannelScene` (`graphics/channel-scene.tsx`).

> [!warning] Tailwind scans the vault too (2026-10-18). Tailwind v4's source
> detection reads `obsidian/*.md`, so a class-shaped placeholder in a note (an
> arbitrary-value utility whose `var()` name ends in a `*` wildcard) gets
> compiled and breaks the CSS build. Write placeholders in prose, not as class
> names.

## Floating orb docking (2026-10-18)

The site-wide floating AiOrb (`AiHelpAgent`, `md+` only, links to `/trial`)
docks into any `OrbDockSlot({ id, size, accent? })` that's on screen. It flies
there, scales to `size`, takes `accent` and stops spinning. Use a slot wherever
a section shows **one** mascot, so the page never shows two copies of the same
character. Below `md` the slot renders a normal AiOrb. Only one slot holds the
orb at a time (owner ids in `useOrbDock`).

**Perf (2026-11-16):** `AiOrb` watches itself with an IntersectionObserver; off-screen it adds `.m-orb--paused` (all CSS loops `animation-play-state: paused`) and stops its emotion cycle. The halo has `will-change: transform, opacity` so its `blur(8px)` rasterises once. `OrbDockSlot` re-measures at most once per frame on scroll, only while visible.

### Cards on haze sections (2026-11-16)
Cards inside a `HazeField` section use `rounded-3xl border border-line bg-background` (white + hairline), never `bg-line-soft` — grey cards turn muddy on the tinted haze.


> [!note] Typeface (2026-11-16)
> Figtree (variable, self-hosted in `src/fonts/`) is the **only** font. Bitter (Google Fonts serif) was removed; `--font-serif-display` is no longer defined, so `--font-display` / `.display-serif` / `font-serif` fall back to Figtree. Don't add `next/font/google` back: it fetches from Google at build time, which has failed in CI. Self-host any new font with `next/font/local`.

## Scoped sub-brand: VHS Late Night (creator page, 2026-12-20)

`/pulse/creators` has its own palette in the same three tiers: `--raw-color-vhs-*` → `--vhs-*` → `--color-vhs-*`, `--shadow-vhs-*`, `--font-vhs-*`. Use them only on that page. Its font roles (`--vhs-font-mono`, `--vhs-font-neon`) are set on the `.theme-vhs` scope class rather than `:root`, because next/font defines `--font-vt323` / `--font-monoton` on the view's wrapper and a `:root` var() would resolve to nothing. Static effects: `.vhs-scanlines`, `.vhs-screen`, `.vhs-text-neon`, `.vhs-text-osd`. See decisions-log "Creator page stands apart".

### Screening Room (creator variant A) — Xura styling
The page's components use `sr-*` utilities, but `.theme-sr` maps those roles onto Xura's palette (`--sr-void` → `--background`, `--sr-ink` → `--foreground`, `--sr-dim` → `--muted`, `--sr-card` → `--line-soft`, `--sr-card-edge` → `--line`, `--sr-hot` → `--pulse-no`, `--sr-good` → `--pulse-yes`, `--sr-glow` → `--pulse-maybe`) and `.theme-sr-dark` re-points them dark (ink-950 / white / ink-300 / ink-900 / ink-700). Since 2026-12-20 the whole view is dark: its wrapper carries both classes. Display face: Figtree (`--sr-font-display: var(--font-body)`); headings use `display-light` / `display-light-md`. Effect kept: `.sr-screen-glow` (reads `--ambient-rgb`, set at runtime from the playing video). `.sr-spill` and `.sr-beam` were removed with the refined audience. The earlier coral/Unbounded look, curtains, velvet and grain were removed (2026-12-20).
