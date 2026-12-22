---
tags: [meta, decision]
updated: 2026-07-24
---

# Decisions Log (ADRs)

Architecture Decision Records. Each entry captures a choice, its context, and its
consequences. Use [[templates/adr-note]] for new entries. Newest first.

---

## ADR-0046 — Content depth: use cases, comparisons, POV essays, answer blocks (2026-11-16)
**Context:** owner felt ancillary pages were thin. Review vs wonderful.ai and Palantir: their pages are no longer than ours; the gap was point of view, proof, and breadth of search-intent pages. Xura has no customer results yet.
**Decision:**
- New `/use-cases` index + `/use-cases/[slug]` (deviation-investigation, capa-tracking, monthly-sales-review, leadership-decks, plant-performance-review, hiring-pipeline) from `data/use-cases.ts`; facts from the product's employee seeds.
- New `/compare/[slug]` (ai-agents-vs-rpa, partner-led-vs-in-house-ai, ai-employees-vs-chatbots) from `data/compare.ts`, with a semantic comparison table.
- `content-blocks.tsx`: `AnswerBlock` (40–60 word definition under the hero for AEO), `EssaySection` (POV + numbered principles), `RelatedLinks`, `ComparisonTable`. Answer blocks on AI employees, workflows, integrations, security, AI transformation, bootcamp; POV essays on AI transformation and bootcamp (`data/pov.ts`); related links on all of them.
- Pharma and manufacturing industry pages gain answer, compliance (Schedule M, 21 CFR 211.192, ICH Q9/Q10; ISO 9001/IATF 16949), systems, FAQ and use-case links.
- **No invented outcomes:** industry "What changes" stats that implied results ("3d → hrs", "days → mins", "24/7"…) replaced with factual descriptions; use-case examples are labelled "Example only, not a customer result". Add real proof (story pages) once pilots produce numbers.

## ADR-0045 — Real Pexels photos, no blur treatment (2026-11-16)
**Context:** the AI-generated stand-in photos and the lens-blur + heavy-grain treatment read as smudged.
**Decision:** use real Pexels photos (Indian/South Asian professionals, matching each scene), credited in `public/assets/photos/CREDITS.txt`. `PhotoFill` renders one sharp image with light grain (12%); the blurred edge copy is gone. Supersedes the "no stock photos" preference for these slots, at the owner's request.

## ADR-0044 — Hero video plays on phones, as a light portrait cut (2026-11-16)
**Context:** the hero video was desktop-only (15 MB, landscape) so phones saw a still poster. Owner wanted phones to play video, like wonderful.ai.
**Decision:** ship a separate phone cut (9:16 centre crop, 540×960, ~1.5 MB, no audio, faststart) via `BackgroundVideo`'s `mobileSrc` / `mobilePoster`. Mount the video only after `window.load`; skip it for reduced motion, Data Saver and 2G. Supersedes the "poster only on phones" rule from the original component.

## ADR-0043 — Free bootcamp offer, spring menus, real brand logos (2026-11-16)
**Decision:** (1) ~~The 2-day bootcamp is free for the first 50 companies~~ — withdrawn the same day (owner): the site no longer mentions the offer; the bootcamp is quoted per company and credited to the deployment. (2) Nav mega-menus open with a spring (clip-path unroll + fade), per the springs-first rule. (3) Integration logos are the real brand marks from Simple Icons (CC0 path data, vendored into `data/brand-logos.ts`, no runtime dependency), shown only for systems the site already names. Microsoft marks (Teams, Excel, SharePoint) aren't in Simple Icons, so they stay text-only.
**Resolved (owner, 2026-11-16):** keep SAP, Salesforce and BigQuery, and show a wider set (33 logos in two rows). The owner vouches for the list; the product code on disk did not show connectors for every one of them.

## ADR-0042 — Sub-pages show the work, not just describe it (2026-11-16)
**Context:** owner found the six ADR-0041 pages thin and templated: same card grids, no visuals, copy repeated from /platform.
**Decision:** each page gets sections built for its topic, from `sections/shared/depth-sections.tsx`: `WalkthroughSection` (one real job step by step, with Reads / Produces and approval gates), `SplitSection` (copy + visual), `ProfilesSection` (AI employee profiles with real outputs), `ChecklistSection`, `DataFlowDiagram`. Per page: AI employees = profiles + "a day with Meera" (with ApprovalFeed); Workflows = Deviation to CAPA walkthrough + templates by team; Integrations = what Xura does per system + KnowledgeGraph explainer; Security = data-flow diagram + security-review checklist; AI transformation = 90-day timeline + first jobs by team; Bootcamp = agenda + who to bring / what to prepare. Copy in `data/subpages.ts` (depth block). Facts stay within what the site already claims.
**Open:** bootcamp agenda detail and "Weeks 3–12 tune and hand over" need owner confirmation.

## ADR-0041 — Nav restructure: every menu item gets its own page (2026-11-16)
**Context:** the Platform menu mixed products, a service (Deployment) and trust, and three items pointed at anchors (`/#ai-employees`, `/platform#flows`, `/platform#trust`). Labels didn't match search terms ("Flows"), and there was no page for the bootcamp, integrations or the H1's "AI transformation" keyword.
**Decision:** Platform ▾ = Overview, AI employees (`/ai-employees`, "AI agents" in meta), Workflows (`/workflows`, was "Flows"), Apps, Integrations (`/integrations`), Security (`/security`). New How we work ▾ = AI transformation (`/ai-transformation`), 2-day bootcamp (`/bootcamp`), Deployment. Industries unchanged. Copy reuses only facts already on the site (no new connectors or certifications).
**Later:** Customers/case studies and Pricing once content exists.

## ADR-0040 — Dedicated /apps and /deployment pages

**Date.** 2026-11-16

**Context.** Apps and the deployment model each lived in one section of
/platform or the home, but they're the two things that set Xura apart and
have their own search demand ("build internal apps with AI", "AI
implementation/deployment partner").

**Decision.** Add `/apps` and `/deployment`, built from shared inner-page
pieces (`PageHero`, `FaqSection` with FAQPage JSON-LD, `CtaBand`) so future
pages (e.g. `/flows`) are cheap. Copy comes from the product code (apps) and
facts already on the site plus owner input (hosting: Xura cloud, the
client's VPC, or on premises).

**Consequences.** Catalog apps marked `planned` in the product are shown as
examples, never "ready-made" — update when they ship. The deployment page's
week-by-week timeline, bootcamp day split and "what you provide" FAQ are
reasonable generalisations of existing copy; confirm with the owner. Don't
name specific clouds or certifications until confirmed.

## ADR-0039 — Xura's own background and statement visuals

**Date.** 2026-11-15

**Context.** The owner flagged that the statement band (silk texture, square
dot ring, typing chips) read as a copy of wonderful.ai's AI OS section, and
that every dark section shared the same blurred dark gradient.

**Decision.** Use the reference for structure and restraint only, not its
specific motifs. Backgrounds become `FlowField`, a faint flow-diagram
pattern (nodes, connectors, step cards) that echoes what Xura builds, on
flat ink. The statement band shows Xura's core idea, work drafted from your
systems waiting on a person, as an `ApprovalFeed`.

**Update (2026-11-16).** At the owner's request, dark backgrounds became a
generated blue-to-ink gradient with grain (inside `FlowField`, flow pattern
kept faint on top) instead of flat ink. Product replicas may use the
product's own colours (`app-*` tokens). Light bands use a matching haze
(`HazeField`), and each page type gets its own palette (blue, violet, teal,
amber, green) via CSS variables set by a `.palette-*` class on the view.

**Consequences.** `BlurField`, `DotGrid`, `TypingChip`, the silk texture and
its generator were deleted. New dark sections should use `FlowField` with a
different `variant` from their neighbours.

## ADR-0038 — Background video in the home hero

**Date.** 2026-11-15

**Context.** The owner wanted the hero to use video of factories and labs,
like wonderful.ai, without losing quality.

**Decision.** One pre-stitched file (three clips, crossfaded) instead of
several `<video>` elements: one request, one decoder, seamless loop. H.264
CRF 20 at 1920×1080 (~21 MB; ~24 MB / 29 s after a fourth clip was
added) for quality. `BackgroundVideo` loads it only on
md+ screens without reduced motion and pauses it off screen; phones get the
poster. The video lives in `public/assets/video/` (committed, served as-is by
the static export).

**Update.** The grade and film grain are baked into the file
(`scripts/render-hero-video.sh`) rather than CSS filters on `<video>`: one
consistent look across browsers and no per-frame filter cost. Grain raised
the file to ~36 MB at CRF 20, so it ships at grain `alls=5`, CRF 23 (~15 MB,
29 s). Those two values are the levers for size vs. quality.

**Consequences.** ~21 MB on first desktop visit (progressive, after the
poster) and in the repo. If it hurts LCP or hosting, re-encode at CRF 23 or
add an AV1/WebM source. Swap for own footage when available.

## ADR-0037 — Platform page holds the feature depth

**Date.** 2026-11-15

**Context.** The 7-section home (ADR-0035) dropped the old home's feature
sections (connectors and knowledge graph, outputs, flows, channels,
enterprise controls). Technical buyers and feature searches still need them.
wonderful.ai keeps its home short and puts depth behind a "Platform" menu.

**Decision.** Add `/platform` with that content in the new monochrome system
(reusing `KnowledgeGraph`, `ChannelScene`, `ShotCrop`, product screenshots
and the old copy, moved to `data/platform.ts`), and a desktop "Platform"
mega-menu in `SiteNav` (`PlatformMenu`, client leaf; opacity-only CSS
transition; Escape / outside-click / mouse-leave close). Label "Platform",
not "Product", to match "platform + team".

**Consequences.** The old home section files (`features.tsx`, `outputs.tsx`,
`recommendations.tsx`, `enterprise-ready.tsx`, `how-it-works.tsx`,
`channels.tsx`) remain unused; their copy now lives in `data/platform.ts`.
Enterprise-control claims were carried over from the existing site as-is.
Update (same day): an Industries mega-menu was added on a shared
`NavDropdown` shell; the `/industries` hub was kept (breadcrumb parent,
broad searches) and restyled rather than replaced by the menu.

## ADR-0036 — Industry pages use the home design system

**Date.** 2026-11-15

**Context.** A design review found the industry pages still on the old site's
look (blue-washed stock photos, coloured employee orbs, small cards, a
routine timeline, "AI employees" headlines), so "Explore Pharma" from the new
home felt like a different company.

**Decision.** Rebuild `IndustryView` with the home's pieces: `PhotoFill` hero
from a new `Industry.photo` field, `SiteNav overDark`, `Breadcrumbs
tone="dark"`, `SectionHead`/`Reveal`, `BlurField` dark bands, a `RailNav`
scroll rail for use cases, large-number stats, dark closing. Monochrome; no
employee colours. Copy reframed to "AI transformation for {industry}".

**Consequences.** `routine-timeline.tsx`, `EMPLOYEE_ACCENT` usage on these
pages and `Industry.employees` are no longer rendered (data kept). The
`scenario` blocks are illustrative, not customer results (owner confirmed
2026-11-15). The owner didn't want an "illustrative" callout, so the
headings were reworded from customer stories ("A specialty API manufacturer
cuts…") to reader outcomes ("Yield investigations that took three days,
answered in hours.") under the label "What changes" — no implied customer.
Replace with real, named results once pilots produce them. The industries index
page still uses the older layout.

## ADR-0035 — Home follows wonderful.ai's structure, photo-free for now

**Date.** 2026-11-15

**Context.** After the imagery pass (ADR-0033 follow-ups) the home had 12
sections of small cards, numbered steps, UI mockups and old-brand yellow
and green. The owner said it had deviated from the wonderful.ai visual
reference, and rejected stock (Pexels) photos as stand-ins.

**Decision.** Seven sections with large surfaces and few words, centred
type, monochrome ink and paper. Photography is replaced by abstract,
static `BlurField` backdrops plus real product outputs; no stock people
and no AI-generated people (they would misrepresent "our team"). Each
backdrop is a marked `PHOTO SLOT`. Problem, Why Xura and Trust collapse to
one line each; the FAQ stays for SEO/AEO.

**Update (same day).** The owner then supplied generated photos made from
`workflows/photo-brief.md`; they now fill the hero, team card, industry
tabs, bootcamp card and closing. They are stand-ins: the hero and team card
must become real team photos, and none may be captioned as our team or a
client. The tiles were cut from contact sheets (~410 px); they were AI-upscaled 4×
with Real-ESRGAN (offline tool, not a dependency), which restores usable
detail, but full-resolution exports should still replace them before launch.

**Consequences.** Some SEO body copy is gone; the H2s, FAQ and JSON-LD carry
the search phrases. Industry pages still use the old Pexels photos and the
old layout — next to redo. When team photos arrive, swap each `PHOTO SLOT`
backdrop for a darkened photo (`next/image`, resized via
`scripts/resize-images.mjs`).

## ADR-0034 — Pricing page hidden

**Date.** 2026-11-14

**Context.** With the bootcamp model (ADR-0033), bootcamp and deployment
prices are quoted per company, and the owner didn't want the per-seat plan
prices public either.

**Decision.** Remove the `/pricing` route and every link to it. Keep
`views/pricing.tsx` and `data/pricing.ts` (incl. `ENGAGEMENT_STEPS`) so the
page can return by re-adding `src/app/pricing/page.tsx` and the sitemap,
nav and footer entries.

**Consequences.** The only pricing signal on the site is "paid bootcamp, fee
credited to your deployment". The `pricing_view` analytics event and
`getProductStructuredData` are now unused. If the old live site has
backlinks to `/pricing`, add a redirect to `/#bootcamp` when porting to git.

## ADR-0033 — Home rebuilt around platform + deployment team

**Date.** 2026-11-14

**Context.** The Nov 2026 pitch repositions Xura from "an AI employee product"
with a free pilot to "platform plus our deployment team", starting with a paid
2-day bootcamp. A review against wonderful.ai and three SEO/AEO agent
simulations ([[home-repositioning-plan]]) found the old home used our own
language, had no citable "Xura is…" sentence and still advertised a free pilot.

**Decision.** New home built from new sections in
`src/components/sections/home/` with all copy in `src/data/home.ts`. Visual
direction borrows wonderful.ai's restraint (light canvas, oversized
light-weight headlines, black pills, one dark band, rounded cards) without its
photography or enterprise jargon. Keyword H1 with the slogan as a tagline; one
primary CTA ("Book a 2-day bootcamp") throughout; home FAQ with FAQPage
JSON-LD; `Service` JSON-LD; Organization gains Hyderabad address and
India + Southeast Asia `areaServed`; `/llms.txt` added. Built in a separate
copy of the project (`xura-marketing-v2`) so the live site is untouched.

**Consequences.** The old home sections stay in `sections/` (unused; kept for
a possible rollback). Follow-up the same day moved pricing, nav, footer,
`/trial` and industry pages to the bootcamp model: the free pilot is retired,
"Start free" became "Sign in", and bootcamp/deployment prices stay
unpublished while the per-seat platform plans keep their $ prices. No proof strip ships until there are real,
permissioned results.

## ADR-0032 — Pre-generated responsive images on the static export

- **Status:** Accepted
- **Date:** 2026-11-07
- **Context:** The static export has no image optimiser, so `unoptimized: true`
  sent full-size files to every device. PageSpeed estimated 331 KiB of waste on
  mobile, including a 1212px logo displayed at about 32px.
- **Decision:** Use a custom `next/image` loader (`src/lib/images/loader.js`) that
  maps requested widths to committed variants made by
  `scripts/resize-images.mjs`. This refines the image trade-off in ADR-0022.
- **Consequences:** Existing `sizes` props now produce useful `srcset`s without
  changing components. Adding or replacing an image under `public/assets/product`,
  `public/assets/photos` (added 2026-11-15, ADR-0035) or `public/industries`
  requires re-running the script, or the variant 404s.

---

## ADR-0024 — Cursor-field animations exempt from spring-only rule

- **Status:** Accepted
- **Date:** 2026-08-15
- **Context:** `PixelWordmark` (footer) drives per-cell brightness and scale
  from cursor proximity, updated every frame. The project rule
  ([[animation-system]]) says all motion is spring-based via
  `@react-spring/web`. Spring physics don't fit here: the driver is a
  continuous input field (pointer position), not a discrete `from → to`
  transition, and each cell needs a cheap scalar ease toward a target
  derived from that field.
- **Decision:** Cursor-field animations (input-driven, continuous, per-frame,
  hundreds of cells on one canvas) are exempt from the spring-only rule and
  may use an exponential ease inside a rAF loop. The rule still governs
  reveal, scroll, stagger, and layout-affecting motion.
- **Consequences:** Adds one canvas-based render path; keeps DOM node count
  and layout thrash low. Any new cursor-field surfaces should follow the same
  pattern: `IntersectionObserver`-gated loop, coarse-pointer / reduced-motion
  short-circuit, exit rAF when idle.

---

## ADR-0021 — Adaptive grid scale-up threshold lowered to 1440px

- **Status:** Accepted
- **Date:** 2026-08-12

**Context.** The adaptive scaling grid (see ADR-0008) shipped with a 1920px
scale-up threshold: viewports ≤ 1920px used `vw`-based `html { font-size }`
media queries in `globals.css`, and only viewports > 1920px were scaled up by
`<AdaptiveGrid>`. The 1441–1920px range therefore ran on `font-size: 0.833vw`,
resolving to 12–15px on the most common laptop-XL displays (1500, 1600, 1680,
1728). Users reported the layout felt "too small" on those screens, and 4K
desktops also felt under-grown because the default `coef=0.6666` damped the
scale-up.

**Decision.**
1. Drop the `{ maxWidth: 1920, baseWidth: 1920 }` entry from `GRID_BREAKPOINTS`
   in `src/components/common/grid/grid.config.ts`, so `GRID_BASE_WIDTH`
   resolves to 1440.
2. Remove the matching `@media (max-width: 1920px)` block from
   `src/app/globals.css` (the 1440 / 1024 / 640 media queries are unchanged).
3. Mount `<AdaptiveGrid coef={1} />` in `src/app/layout.tsx` for fully
   proportional scale-up.

**Consequences.**
- Viewports ≤ 1440px: unaffected — same media queries, same font-sizes.
- Viewports 1441–1920px: fall back to the base 16px root, then the runtime
  `AdaptiveGrid` scales up 1:1 from there. Fixes the shrink-valley.
- Viewports > 1920px: root font-size tracks viewport 1:1 rather than being
  damped, so 4K/5K displays grow proportionally.
- No SSR flash-shrink: initial paint at 16px is the desired end state, and
  `AdaptiveGrid` only ever scales *up*.

---

## ADR-0020 — Free-trial form submits client-direct to Google Sheets

- **Status:** Accepted
- **Date:** 2026-08-11

**Context.** [[frontend/architecture|AGENTS.md rule #9]] says external calls
run server-side in `app/api/**/route.ts` and secrets stay server-only. The
free-trial form was first built that way: `TrialForm` posted to
`/api/trial`, a Route Handler zod-validated and forwarded to a Google Apps
Script Web App using a server-only `TRIAL_ENDPOINT`. That is the safe
default and stays the default for anything with real secrets.

xuralabs.com's current marketing site does not do it that way. Its form
submits **directly from the browser** to the same Apps Script URL, twice for
durability: an `Image().src = SHEETS_URL + '?' + params` GET beacon *and* a
`fetch(SHEETS_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(data) })`.
The URL is a Google Apps Script Web App bound to a Google Sheet; it is
public by design (deployed as *Execute as: Me · Who has access: Anyone*)
and is meant to receive unauthenticated writes.

**Decision.** Match xuralabs's plumbing exactly. `TrialForm` is now a client
component that submits directly to the Apps Script URL using the same
double-submit pattern. The old `/api/trial` route and server-only
`TRIAL_ENDPOINT` are removed. The URL is **hard-coded** as a `SHEETS_URL`
constant in the component itself — the project ships as a static-friendly
GitHub-hosted site with no env layer, and the URL is public by design, so
inlining it is simpler than a `NEXT_PUBLIC_*` env var. To redirect
submissions, deploy a new Apps Script and edit the one constant.

**Consequences.**
- A single project rule (AGENTS.md rule #9) is intentionally waived for this
  one form. Rationale: the endpoint is a *design-public* Apps Script URL
  bound to an unauthenticated write, not a secret. Exposing it in the client
  bundle costs nothing that going through our server would fix, and matching
  xuralabs's proven plumbing avoids surprises during the migration.
- Consumer email domains are blocked inline (matches xuralabs's block-list).
  Extra fields `source: "trial-page"` and `ts: <ISO>` are stamped at submit
  time so rows in the sheet stay attributable.
- The double-submit is belt-and-braces: even if one channel is blocked
  (ad-blockers strip beacons, network filters strip no-cors fetches), the
  other lands. Success is optimistic — no-cors responses are opaque, so we
  can't read status; we show the "You're in" state on submit and let the
  operations team verify in the sheet.
- Rule #9 still holds for every other external integration (CRM, contact
  forwarding, etc.) — those go through `app/api/**` with server-only env
  vars. This carve-out is scoped to the trial form only.

---

## ADR-0019 — AiOrb keyframe carveout (Xura's visual identity)

- **Status:** Accepted
- **Date:** 2026-08-09

**Context.** The AiOrb is Xura's product-wide visual identity — a squircle
"face" with cycling emotions, a floating brow, blinking eyes, a periodic 3D
spin, and a pulsing halo. It exists across every Xura surface (mobile shell,
Ask Xura, chat avatars). ADR-0002 forbids CSS keyframes for reveal / scroll /
staggered motion; ADR-0014 allows CSS transitions only for trivial discrete
state changes. Neither covers a self-contained *identity* whose entire visual
premise is continuous CSS animation.

**Decision.** The AiOrb keeps its CSS keyframes (blink, float, halo pulse,
scan, spin, face-shift, sheen-shift, body-turn, ring-out, active-flash).
Rationale: it is a discrete "graphical" component, not motion-in-a-layout;
porting it to springs would require re-implementing its 3D face parallax and
per-emotion morphs from scratch and would lose fidelity with the Xura app.

**Consequences.** Only the AiOrb and its child elements (`.m-orb__*`) are
covered by this carveout. Any new keyframes elsewhere still need an explicit
exception. If the orb's motion misbehaves (jank, over-work), work goes
through [[optimize-3d-scene]] first — the same performance discipline that
governs the [[decisions-log|ADR-0018]] canvas backdrop.

---

## ADR-0018 — Canvas rendering loops are exempt from the "all motion is spring-based" rule

- **Status:** Accepted
- **Date:** 2026-08-09

**Context.** The hero backdrop is a self-contained `<canvas>` scene driven by
`requestAnimationFrame` (a low-poly rotating wireframe ported from the Xura
app's post-login home). It has no DOM-visible transforms — every pixel is
drawn imperatively into the canvas context.

**Decision.** ADR-0002's spring-only rule targets React/DOM motion (transform,
opacity, layout, scroll-driven reveals). Continuous, self-contained canvas /
WebGL render loops that don't animate any DOM property are out of scope.
`HeroBackdrop` may keep its `rAF` loop; the [[optimize-3d-scene]] skill governs
performance work on such scenes.

**Consequences.** No spring wrapping of `<canvas>` scenes. Framework rules
still apply at the DOM boundary (mounts, opacity fades of the whole canvas,
show/hide). Any new canvas scene must honour `prefers-reduced-motion` and
should be considered by [[optimize-3d-scene]] before shipping.

---

## ADR-0017 — A skill states its preconditions and its own internal conflicts

- **Status:** Accepted
- **Date:** 2026-07-24

**Context.** `optimize-3d-scene` (ADR-0016) was run for the first time on a real
scene outside this repo — a raw WebGL project, no three.js, no scroll. The fix
order held up; what cost hours was everything the skill left implicit. Ranked by
time burned:

1. **§0 could not be executed at all.** `renderer.info.render` /
   `.programs.length` exist only on `THREE.WebGLRenderer`, yet the skill's own
   title says "three.js / WebGL". The agent had to invent instrumentation before
   it could take a baseline.
2. **The measurement environment was never stated**, and all three failure modes
   fired: dev-mode numbers are invalid (eager chunk serving faked a §1 failure;
   Strict Mode's double-mount faked 2 listeners and a halved frame rate), a
   stale `next start` on the port served 500s that read as a code bug, and
   `waitUntil: "networkidle0"` never fires against `next start`.
3. **§1 actively breaks §3.** `dynamic(ssr: false)` means the scene cannot
   compile until after hydration; on Regular 3G + 4× CPU programs linked at
   5.0 s against a loader that lifted at 2.36 s. Two correct steps, silently
   contradicting each other.
4. **§3's stall list was GPU-only** — all four causes shader/texture/target —
   but the worst stall measured was a 3.9 s main-thread CPU decode. Workers
   appeared nowhere in the skill.

Plus four smaller ones: the `as="fetch"` preload credentials trap (only
`use-credentials` + `include` dedupes; the other pairings silently
double-download), §5's `1000/30` actually measuring ~26 fps because of how the
ticker throttles, §7's "cut the sparse end" having no lever on a *baked* point
buffer, and §13's `lvh` being read as applying to the layout when it is for the
canvas only.

**Decision.** Fold all of it back into the skill, and adopt two rules for how
this and every future skill is written:

- **A step states its preconditions.** §0 now ships a `getContext` hook that
  gives a raw WebGL scene the counted equivalents of `renderer.info`
  (`draws` / `verts` / `links[]` timestamps / captured `attrs`), and a
  *measurement environment* block: production build, kill the old server first,
  `waitUntil: "load"`, and — because SwiftShader is not a GPU — only counted
  quantities transfer, never absolute fps.
- **A step names where it fights another step.** §3 now carries the §1 conflict
  explicitly, with the measurement that exposes it (link timestamps vs handoff
  time) and the fix (preload the data from the HTML; gate the loader on
  scene-ready, not on a duration).

Also added: §3 gains a fifth stall cause (CPU decode → Worker, with
transfer-in-both-directions) and the preload-credentials warning; §5 states the
~26 fps reality; §7 requires a decile ordering check before truncating a baked
buffer; §13 splits canvas `lvh` from content `dvh`; §1's poster is rejustified
(crawler screenshots and the no-WebGL fallback — *not* layout stability) with
two crops for tighter-axis framing and the `headers()` → `○`→`ƒ` prerender
trade-off named.

**Consequences.** The skill now works on a scene with no three.js in it, and its
first section can be executed instead of merely read. The cost is a longer §0 —
an agent must build instrumentation and a production build before touching
anything — which is the correct tax: every number the skill asks for later is
worthless without it. Deliberately kept unchanged, because the field run
confirmed them: the cheapest-first ordering, the canonical-file table, and
"don't invent new shapes; port these" — the `device.ts` port dropped in clean
and is most of why that run went as fast as it did.

---

## ADR-0016 — Skills are registered in the vault, not just dropped in `.claude/`

- **Status:** Accepted
- **Date:** 2026-07-24

**Context.** The first Claude Code skill for this starter —
`optimize-3d-scene` — arrived as a folder under `.claude/skills/`. A skill there
is discoverable to Claude Code *at runtime*, but it is invisible to the vault:
nothing in `obsidian/` said it existed, when to reach for it, or how it relates
to the hard rules. That contradicts ADR-0006 (the vault is the single source of
truth) and leaves the invocation decision to model judgement — exactly the kind
of thing this project pins down in writing. A performance request on a
scene-carrying project would otherwise get whatever fix order the agent invented
that day, when the skill exists precisely because the order matters (audit →
bot path → tiering → prewarm → visibility gate → budgets → fill).

**Decision.** A skill is only "installed" once it is registered:

1. The skill lives at `.claude/skills/<name>/`.
2. A vault note under `workflows/` documents what it does, its trigger
   conditions, and how it maps onto this project's primitives.
3. It is linked from [[README]]'s Map of Content and from the skills table in
   [[ai-agent-guide]].
4. If invocation should be non-optional, the routing rule goes into AGENTS.md's
   hard rules — the shim every agent reads first.
5. It is logged in [[changelog]].

For `optimize-3d-scene` this became **hard rule #11**: a performance / jank /
pre-ship request **and** a three.js or WebGL scene in the project → invoke the
skill and follow its order. The vault note [[optimize-3d-scene]] additionally
maps the skill's canonical patterns (which reference an external workspace) onto
what the starter already ships — the shared ticker (ADR-0009) for its one-rAF
rule, `isBot()` (ADR-0010) for its bot path, the Lenis store for scroll, the
in-view hooks for its render gate — so following the skill does not produce a
second copy of infrastructure that exists.

**Consequences.** Skill invocation becomes a documented rule rather than a guess,
and the routing survives model, tool and session changes because it lives in
AGENTS.md and the vault, not only in the skill's own `description`. The cost is
one extra note plus two index edits per skill — the same tax every component and
hook already pays. The starter still ships **no `three` dependency**
([[tech-stack]] unchanged); rule #11 is dormant until a project adds one. A
wrong vault path inside the skill (`obsidian/Meta/…`, plus an `open-questions.md`
this vault does not have) was corrected as part of registering it — registration
is also the moment a skill gets checked against reality.

---

## ADR-0015 — Strict three-tier design-token naming convention

- **Status:** Accepted
- **Date:** 2026-07-17

**Context.** ADR-0004 made tokens the styling currency but never said what a token
should be *called*. The starter shipped two tokens (`--background`,
`--foreground`) and no grammar, so every project built from it would invent its
own — defeating the point of a shared starter, since an agent moving between
projects could not predict a token name without reading `globals.css`. Reference
taken from [Mavik Labs — *Design Tokens in Tailwind v4*](https://www.maviklabs.com/blog/design-tokens-tailwind-v4-2026/)
(three tiers: primitive → semantic → component).

**Decision.** Adopt the three-tier model with an explicit grammar, documented in
[[design-system]] and codified as AGENTS.md hard rule #4:

| Tier | Grammar | Lives in |
|------|---------|----------|
| Primitive | `--raw-<category>-<name>[-<shade>]` | `:root` |
| Semantic | `--<role>[-<variant>][-<state>]` | `:root` |
| Component | `--<tw-namespace>-<component>[-<property>]` | `@theme inline` |

- Only Tier 1 holds literals; Tier 2 names purpose, never appearance; Tier 2 is
  the themeable layer (dark mode overrides there). No tier may be skipped.
- Every `@theme inline` entry is exactly `--<namespace>-<role>: var(--<role>)`.
  `inline` is load-bearing — it inlines the `var()` into each utility so Tier 2
  overrides cascade; binding a literal freezes the value and breaks theming.
- Tier 3 stays rare by design (ADR-0012 prefers a React component).

**Two deliberate deviations from the reference article**, both verified against
`tailwindcss` v4.3.3 by compiling a probe stylesheet:
1. The article names primitives `--color-blue-500`. We prefix them `--raw-*` and
   keep them out of `@theme` — under Tailwind v4 a `--color-*` entry *generates
   utilities*, so naming primitives that way would emit a `bg-blue-500` for every
   raw value and let markup bypass the semantic tier.
2. The article lists `--duration-fast` / `--duration-normal` next to `--ease-*`.
   **There is no `--duration-*` namespace in Tailwind v4** — the probe confirmed
   `duration-fast` compiles to nothing and the variable is not even emitted from
   `@theme inline`. Durations therefore stay Tier 2 only, consumed as
   `duration-[var(--duration-fast)]`. (`--ease-*` *is* a real namespace and is used.)

Retrofit is **minimal and unopinionated**: the existing background/foreground
tokens were restructured into the tiers, and the primitives/durations/`--ease-entrance`
/`--leading-display` they imply were added. **No brand palette was invented** —
the convention is the deliverable; projects add `--raw-color-brand-*` themselves.

**Consequences.** Token names are now predictable across every project from this
starter. This **amends ADR-0004**, which said only that new values go in
`globals.css` first — they must now also follow the tier grammar. `globals.css`
grew a documented tier structure but stays bounded (ADR-0012). Existing markup is
unaffected: `bg-background` / `text-foreground` still resolve, since the Tier 2
names and `@theme` bindings kept their public names.

---

## ADR-0014 — Narrow CSS-transition exception for trivial state changes

- **Status:** Accepted
- **Date:** 2026-07-17

**Context.** ADR-0002 banned CSS transitions outright to force every motion
through the spring layer. In practice the ban's cost lands hardest where its
benefit is lowest: a nav link fading its colour on hover had to become a client
component wrapping `<Hover>` with a spring config, to animate one property that
no user will ever interrupt or perceive as physical. The rule pushed teams toward
either boilerplate or quiet rule-breaking.

**Decision.** Keep hard rule #1 for all real motion; carve out one narrow,
condition-bound exception. CSS `transition-*` is allowed **only** for simple,
discrete state changes — `hover:` / `focus-visible:` / `active:` colour, opacity,
border-colour, underline, and small decorative nudges — subject to three
conditions, all required:

1. **Token-backed timing** — `duration-[var(--duration-fast)] ease-entrance`; raw
   ms/cubic-bezier values remain banned by hard rule #4.
2. **`transition-*` only** — `@keyframes` stay banned outright. Anything long
   enough to need keyframes is long enough to deserve a spring.
3. **Utilities only** — the transition lives in `className`, never in a CSS file
   (ADR-0012).

Everything scroll-driven, revealing, layout-affecting, staggered, orchestrated,
or interruptible remains spring-based; text remains [[text-engine]]. Anything
past the allowed list is `<Hover>`.

**Consequences.** A hover colour change no longer needs a client component — the
common case gets cheaper and the spring layer keeps the cases it is actually good
at. This **amends ADR-0002**, whose "CSS transitions are banned" is now "CSS
keyframes are banned; transitions are limited to the list above". The exception is
deliberately narrow and enumerated rather than a judgement call ("simple
animations") so it cannot erode into general CSS animation. `--raw-duration-*` /
`--duration-*` / `--ease-entrance` tokens exist to serve it (ADR-0015).
[[animation-system]], [[design-system]], and [[ai-agent-guide]] updated to match.

---

## ADR-0013 — `<Inview>` self-observe fix; spring components honour resize

- **Status:** Accepted
- **Date:** 2026-06-07

**Context.** `<Inview>` only animated when an external `trigger` ref was passed.
Without one it never revealed. Root cause: `useDynamicInView` returns its target
attachment as a **callback ref** (`setNode`) in the first tuple slot, but
`in-view.tsx` destructured it as `inViewRef` and wrote `inViewRef.current = node`
in the JSX `ref` callback — assigning `.current` to a function instead of calling
it. `setNode` never ran, the observed `node` stayed `null`, and with no `trigger`
the observer had nothing to watch (`trigger?.current ?? node` → `null`). With a
`trigger` it worked only because `trigger.current` bypassed the dead `node` path.
TypeScript flagged this at build time (`Property 'current' does not exist on type
'TargetRefCallback'`), so the build was already failing.

Separately, `<Inview>`, `<Spring>`, and `<Hover>` tracked `width`
(`useWindowWidth()`) as a `useMemo`/`useEffect` dependency to re-evaluate mobile
gating on resize, but never passed it to `isMobileDisabled()` — so the value was
genuinely unused (ESLint `react-hooks/exhaustive-deps` warning) **and** resize
re-evaluation silently did nothing; the check always read `window.innerWidth` at
call time.

**Decision.** This is the second authorized edit to the `#do-not-modify` engine
(after ADR-0009). Two corrections:
1. In `in-view.tsx`, call the callback ref — `setInViewNode(node)` — instead of
   assigning `.current`, so the component observes itself when no `trigger` is
   given.
2. Pass the React-tracked `width` into every `isMobileDisabled(value, width)`
   call across `in-view.tsx`, `spring.tsx`, and `hover.tsx`. This is the
   documented second parameter of `isMobileDisabled` and makes the `width`
   dependency meaningful, fixing resize re-evaluation and clearing the lint
   warnings.

**Consequences.** `<Inview>` now works standalone (the common case). `yarn build`
and `yarn lint` are both clean (0 errors, 0 warnings). The springs folder remains
`#do-not-modify` by default — these were explicitly signed-off bug fixes.

---

## ADR-0012 — Styling lives in utilities and components, not `globals.css`

- **Status:** Accepted
- **Date:** 2026-05-22

**Context.** ADR-0004 made design tokens the styling currency and ruled that
"new values must be added to `globals.css` first." Combined with the
design-system guidance to *"extract repeated multi-class patterns to
`@layer components`"*, the path of least resistance for any repeated visual
pattern became a named class in `globals.css`. On an animation-heavy,
multi-section marketing site that grows the file without bound — a single
global stylesheet accumulating hundreds of component-specific classes that are
never deleted when their component is. The fix is a placement rule, not a
file-splitting trick: splitting `globals.css` into many files only spreads the
same bloat.

**Decision.** Styling follows a strict placement order; `globals.css` stays
bounded by design.

- One-off styling → **Tailwind utilities** in `className`. Nothing enters CSS.
- A repeated pattern with markup/structure/props → a **React component**
  (`components/ui/`), *not* a CSS class. This is the default answer to "this
  looks repeated" — e.g. an eyebrow label with a `::before` dot is an
  `<Eyebrow>` component, not a `.label-eyebrow` class.
- A repeated pure-utility combo with no structure → a Tailwind v4 `@utility`.
- `@layer components` is reserved **strictly** for what utilities and
  components genuinely cannot express: pseudo-elements (`::before`/`::after`),
  third-party DOM overrides (`!important` on library markup), complex
  descendant/state selectors.
- `globals.css` only ever holds: `@import`, tokens (`:root` + `@theme`), base
  element resets (`@layer base`), and the narrow `@layer components`
  exceptions above. If it grows past that, something was misplaced.
- CSS Modules were considered and **rejected** — a second styling mechanism
  for the rare bespoke-CSS case is not worth the extra mental model when
  motion is spring-based (no keyframes — ADR-0002) and utilities + components
  cover everything else.

**Consequences.** `globals.css` stays a few-hundred-line file indefinitely.
"Repeated thing" pressure now pushes toward React components — which the
project wants anyway. This **amends ADR-0004**: design *tokens* still go in
`globals.css` first, but component-specific *classes* no longer do.
[[design-system]] and [[component-conventions]] updated to match.

---

## ADR-0011 — API layer: `app/api` route handlers, secrets server-side

- **Status:** Accepted
- **Date:** 2026-05-22

**Context.** The starter had no API layer. It needs a convention for reaching
external services that keeps secret keys off the client and gives endpoints a
consistent shape.

**Decision.** External calls go through Next.js Route Handlers —
`src/app/api/<resource>/route.ts`:
- **The handler owns the work** — business logic, multiple upstream calls,
  filtering, and reading secret env vars all live in `route.ts`. No mandatory
  passthrough service layer; extract shared code only when genuinely reused.
- Secrets are safe in handlers because `route.ts` is never bundled to the
  browser. Secret env vars are **unprefixed**; `NEXT_PUBLIC_` only for
  browser-safe values.
- Every endpoint: validates input with `zod`, returns the `{ data }` /
  `{ error }` envelope via the shared `handle()` wrapper (`src/lib/api/`), runs
  on the Node runtime (not Edge).
- `src/env.ts` validates env with zod — `publicEnv` vs `getServerEnv()`.
- Client Components fetch via `apiFetch` (`src/lib/api-client.ts`), same-origin
  only. Render-time data is read in Server Components.
- Added `zod`. The example endpoint is `app/api/contact/route.ts`.
- Codified as **AGENTS.md hard rule #9**.

**Consequences.** A clear, secret-safe API convention (full note:
[[api-architecture]]). Server Actions were considered for mutations but
deferred — for now everything goes through `app/api`. The choice can be
revisited if forms need progressive enhancement. First server dependency
(`zod`) and first server-only env var (`CONTACT_ENDPOINT`) now exist.

---

## ADR-0010 — SEO & performance hardening

- **Status:** Accepted
- **Date:** 2026-05-21

**Context.** A review found gaps that would hurt a production marketing site:
`metadataBase` defaulted to `null` (relative OG/canonical URLs never resolved to
absolute — broken social previews); `themeColor` sat on the deprecated metadata
field; there was no `robots.txt`, `sitemap.xml`, or structured data; the
`next.config.ts` was empty; `ScrollLayout` leaked a `requestAnimationFrame`
loop; the home view was a top-level `"use client"` (violating hard rule #6);
and the animation-heavy starter ignored `prefers-reduced-motion`.

**Decision.**
- **Site config.** `src/lib/site.ts` (`siteConfig`) is the single source of
  truth for SEO, fed by `NEXT_PUBLIC_SITE_URL` (fallback `http://localhost:3000`).
- **Metadata.** `metadataBase` is always set; `themeColor` moved to a
  `generateViewport()` / `viewport` export; dead `keywords` / `other` tags
  dropped; OG dimensions corrected to match the asset.
- **Crawlability.** Added `app/robots.ts`, `app/sitemap.ts`, and a JSON-LD
  `Organization`+`WebSite` helper rendered once in the root layout.
- **App Router files.** Added `loading.tsx` (enables streaming), `error.tsx`,
  `not-found.tsx`.
- **Rendering.** `HomeView` is a Server Component; client-only animation moved
  to the `HomeShowcase` leaf — models hard rule #6 instead of breaking it.
- **Reduced motion.** `<ReducedMotion>` calls react-spring's `useReducedMotion`,
  toggling the global `skipAnimation` — one app-root mount covers every spring
  and `spring-text-engine`. Chosen over per-component handling for its reach.
- **Build config.** `next.config.ts` now sets `removeConsole` (prod),
  AVIF/WebP, `next/image` breakpoints aligned to the adaptive-grid widths, and
  `poweredByHeader: false`. React Compiler is left as a documented opt-in (needs
  `babel-plugin-react-compiler`).
- Fixed the `ScrollLayout` Lenis rAF leak (cancel on unmount).

**Consequences.** Social/SEO metadata is correct in production once
`NEXT_PUBLIC_SITE_URL` is set. The first project env var now exists (see
[[environment-variables]]). `isBot()` stays available but is discouraged — it
opts routes out of static rendering; reduced-motion is the preferred lever (see
[[seo-metadata]]). React Compiler remains opt-in pending a dependency install.

---

## ADR-0009 — Shared animation ticker; authorized engine performance refactor

- **Status:** Accepted
- **Date:** 2026-05-21

**Context.** A performance review of the animation engine found load issues that
scale with the number of animated components on a page:
- `useLoop` started a **private `requestAnimationFrame` loop per hook instance** —
  N scroll-driven components meant N rAF loops, none of which ever stopped.
- `useWindowWidth` attached a **separate debounced `resize` listener per call** —
  one per spring component.
- `useDynamicInView` re-created its `IntersectionObserver` **on every render**
  (effect keyed on an unstable `options` object), and a dead `Proxy` branch
  created observers that were never disconnected.
- `useLoop`'s mount-only effect captured a **stale `onRender`**, so prop changes
  after mount were ignored.
All of this lives under `src/hooks/animation/` and `src/components/animation/springs/`
— `#do-not-modify` (ADR-0002).

**Decision.** With explicit user sign-off, apply a one-time performance refactor
to the protected engine, and introduce a shared, unprotected loop primitive:
- New `src/lib/animation/ticker.ts` — a single app-wide, reference-counted rAF
  loop (`subscribeToTicker`). It starts on the first subscriber, stops on the
  last, and throttles each subscriber independently. **Not** `#do-not-modify` —
  it is the supported extension point.
- `useLoop` now subscribes to the ticker and reads `onRender` / `framerate`
  through refs (fixes the stale-closure bug). Public signature unchanged.
- `useDynamicInView` rewritten without the `Proxy`: one observer, re-created only
  when the observed element or options actually change; exposes a callback ref.
- `use-window-size.ts` (not protected) now serves all three hooks from one
  debounced `resize` listener via `useSyncExternalStore`. The unused
  `debounceDelay` parameter was dropped.
- `mode="forward"` `scroll` listeners in `<Spring>` / `<Inview>` made `passive`.
- Hard rule #2 amended: the engine stays protected by default; changes require
  explicit sign-off.

**Consequences.** A page with N animated components now runs **one** rAF loop and
**one** resize listener instead of N of each, with no observer churn. Public
hook/component APIs are unchanged except `useWindowWidth`/`Height`/`Size`, which
no longer take a `debounceDelay` argument (no caller passed one). This **amends
ADR-0002's** do-not-modify scope.

A follow-up pass then cleared all 13 pre-existing ESLint problems in the engine
(also authorized): `isMobileDisabled` gained an optional `viewportWidth`
argument, missing `disableOnMobile` effect deps were added, a
`trigger.current`-in-cleanup hazard in `<Hover>` was fixed, `<Handle>`'s
transition effects were ref-stabilised, and `useProgressTrigger` now returns
`progress` as a `RefObject<number>` (no consumer affected).

---

## ADR-0008 — Adaptive scaling grid via root font-size

- **Status:** Accepted
- **Date:** 2026-05-21

**Context.** An adaptive scaling system was dropped into `src/components/common/`
to keep a rem-based design proportional across viewports. It shipped as a
`styled-components` implementation (`createGlobalStyle`, a `css` `media` helper,
`rm`/`em` helpers, plus `colors.ts` / `fonts.ts` / `utils.ts`). `styled-components`
is not a project dependency, and global CSS belongs in `globals.css` per ADR-0004.

**Decision.** Keep only the scaling behaviour; rebuild it to the project stack.
- **Scale down** (viewport ≤ largest breakpoint) — `vw`-based `html { font-size }`
  media queries in `globals.css`, inside `@layer base`.
- **Scale up** (viewport > largest breakpoint) — a `<AdaptiveGrid>` client
  component (`useAdaptiveGrid` hook) sets an inline `html` font-size at runtime,
  reusing the existing `useResizeLoop` render loop.
- Breakpoints live in `grid.config.ts` as typed config; the `globals.css` media
  queries mirror them and must be kept in sync (formula in both files).
- The dropped `styled-components` files were deleted, not committed.

**Consequences.** A rem-based layout now scales as one unit on every viewport.
`styled-components` stays out of the dependency tree. The breakpoint set is
duplicated across `grid.config.ts` and `globals.css` by design — the CSS-only
config rule (ADR-0004) forbids generating the media queries from JS.

---

## ADR-0007 — Automate the vault workflow with Claude Code hooks

- **Status:** Accepted
- **Date:** 2026-05-21

**Context.** The "read the vault first, follow the relevant guide, update the docs
after every change" workflow depended on the user reminding the agent each time.
Documentation drifts the moment it relies on memory.

**Decision.** Encode the workflow as Claude Code hooks in `.claude/settings.json`
(committed, team-wide):
- `SessionStart` — injects a pointer to read the vault first.
- `UserPromptSubmit` — on every request, reminds the agent to consult the relevant
  guide and to update docs for any change made.
- `Stop` — at the end of every turn, blocks **once** to confirm the vault was
  updated. A `${TMPDIR}` marker keyed by session id guarantees it blocks at most
  once per turn (no infinite loop).

**Consequences.** The documentation workflow is enforced without user prompting.
`.claude/settings.json` is now a tracked project file. Hooks are reviewable and
disableable via `/hooks`. New hooks take effect on the next session start (or after
opening `/hooks`). See [[ai-agent-guide]].

---

## ADR-0006 — The vault is the single source of truth

- **Status:** Accepted
- **Date:** 2026-05-21

**Context.** ADR-0001 left dense spec files (`project-specs.md`, `text-engine-docs.md`)
at the repo root alongside the vault, creating duplication — the same conventions
existed both as terse specs and as expanded vault notes, which would drift.

**Decision.** The vault is the **only** documentation source.
- `project-specs.md` — deleted; its content was already decomposed into the
  `architecture/` and `frontend/` notes (and `environment-variables.md`).
- `text-engine-docs.md` — moved into the vault as [[text-engine-reference]].
- `generic-layout-prompt.md` — moved into the vault (see ADR via [[changelog]]).
- Root keeps only thin shims: `AGENTS.md` carries the breaking-change warning and
  hard rules and points into the vault; `CLAUDE.md` and `.cursorrules` both
  `@`-import `AGENTS.md`.

**Consequences.** No documentation duplication. Agents bootstrap from `AGENTS.md`
and read vault notes on demand. This **amends ADR-0001** — root files no longer
hold canonical spec content.

---

## ADR-0005 — Use standard `next/link` for navigation

- **Status:** Accepted
- **Date:** 2026-05-21

**Context.** Two conflicting conventions existed: `project-specs.md` specified
standard `next/link` / `useRouter`, while `generic-layout-prompt.md` specified
custom `<AnimLink>` / `useAnimRouter()` wrappers. The custom wrappers were never
built.

**Decision.** Use standard Next.js navigation — `<Link>` from `next/link` and
`useRouter` from `next/navigation`. The `AnimLink` / `useAnimRouter` convention is
dropped. See [[routing]].

**Consequences.** `generic-layout-prompt.md` §5 updated to match. No animated-route-
transition layer exists; if one is needed later, revisit with a new ADR.

---

## ADR-0001 — Adopt an Obsidian vault as the project brain

- **Status:** Accepted — amended by ADR-0006
- **Date:** 2026-05-21

**Context.** Project knowledge was scattered across root markdown files
(`project-specs.md`, `text-engine-docs.md`, `AGENTS.md`). New contributors and AI
agents had no structured map of the system.

**Decision.** Introduce `obsidian/` as an Obsidian vault — a linked, navigable
second brain. Root spec files remain as machine-read sources; the vault expands on
them. See [[ai-agent-guide]].

**Consequences.** Docs must now be maintained alongside code. The vault is the
canonical place to *understand* the project; root files stay canonical for *tooling*.

---

## ADR-0002 — All motion is spring-based (`@react-spring/web`)

- **Status:** Accepted (inherited from starter) — amended by ADR-0014
- **Date:** Project baseline

**Context.** Marketing sites need rich, interruptible, physically natural motion.
CSS transitions and keyframes are rigid; competing libraries add weight.

**Decision.** Use `@react-spring/web` for every animation. A custom component layer
(`src/components/animation/springs/`) wraps it. CSS keyframes and `framer-motion`
are **banned**. CSS transitions were banned outright here; **ADR-0014 narrows that
to allow `transition-*` for trivial hover/focus state changes only.**

**Consequences.** All animation goes through the [[animation-system]]. The springs
folder is `#do-not-modify`. Text animation is delegated to [[text-engine]].

---

## ADR-0003 — Routes delegate to Views

- **Status:** Accepted (inherited from starter)
- **Date:** Project baseline

**Context.** Mixing routing concerns with page UI makes `app/` files heavy and hard
to test.

**Decision.** `app/**/page.tsx` files only import and render a component from
`src/views/`. All layout/UI logic lives in the view. See [[routing]].

**Consequences.** Every route is a 3-line file. Views are the real page components.

---

## ADR-0004 — Tailwind v4 with CSS-based config

- **Status:** Accepted (inherited from starter) — amended by ADR-0012 and ADR-0015
- **Date:** Project baseline

**Context.** Tailwind v4 removes `tailwind.config.js` in favour of CSS-native config.

**Decision.** All theme tokens live in `globals.css` under `:root` and `@theme inline`.
No JS config file. Raw values in class names are banned. See [[design-system]].

**Consequences.** Design tokens are the only styling currency. New values must be
added to `globals.css` first — and, per ADR-0015, must follow the three-tier
naming convention.

---

## ADR-0021 — No cookie consent banner

- **Status:** Accepted
- **Date:** 2026-08-12

**Context.** The site sets no analytics, marketing, or fingerprinting cookies.
Only third-party service in play is a client-side POST to a Google Apps Script
Web App from the trial form. The former `components/common/Cookie/*` banner
stored nothing but its own consent flag in `localStorage`.

**Decision.** Remove the banner and the entire Cookie module. If a
tracking / analytics dependency is ever added, reintroduce a proper CMP
alongside it — not before.

**Consequences.** No visual consent surface. Adding any script that drops
cookies without a CMP would breach GDPR/ePrivacy; this ADR is the guard
rail against silently adding one.

---

## ADR-0022 — Ship this fork as a static export (GitHub Pages)

- **Status:** Accepted — fork-specific (only in `Xura-Web-v2-static`)
- **Date:** 2026-08-12

**Context.** The upstream `Xura-Web-v2` app is a full Next.js SSR project.
This fork exists to keep hosting on the existing `xura-marketing` GitHub
Pages repo + `xura.co` domain, avoiding introducing Vercel to the stack.

**Decision.** Turn on `output: "export"` in `next.config.ts`. Configure:
- `images.unoptimized: true` (Pages can't run the on-the-fly optimiser).
- `export const dynamic = "force-static"` on `app/icon.tsx`,
  `app/robots.ts`, `app/sitemap.ts`.
- Remove `app/api/contact/route.ts` (server routes cannot ship to Pages
  and the site does not call it — the trial form POSTs directly to a
  Google Apps Script from the client).
- `public/CNAME` (contains `xura.co`) and `public/.nojekyll` for Pages.

**Consequences.**
- Build writes the whole site to `out/`, ready to publish to a
  `gh-pages` branch.
- No server routes, no middleware, no ISR. If any of those is later
  needed, revert this ADR and move hosting to Vercel.
- `next/image` no longer transcodes / resizes. Pre-compress heavy
  images at source.
- Trial form still submits to the Google Apps Script Web App
  client-side (see ADR-0020) — no change.

---

## ADR-0023 — CI builds with webpack (opt out of Turbopack) for static export

- **Status:** Accepted — fork-specific (only in `Xura-Web-v2-static`)
- **Date:** 2026-08-12

**Context.** Next 16.2 defaults `next build` to Turbopack. Under
`output: "export"` + `next/font/google`, Turbopack fails in a clean CI
environment to resolve its virtual `@vercel/turbopack-next/internal/
font/google/font` module (`Module not found`). Local builds succeed
because `.next/cache` is warm. Every push to `main` was failing the
Pages deploy for this reason.

**Decision.** Run `yarn next build --webpack` in
`.github/workflows/deploy.yml` (only). Local `yarn build` still uses
Turbopack (fast, incremental). Revisit when Next patches the
Turbopack+export path for `next/font`.

**Consequences.**
- CI build is slower than Turbopack, but reliable and cache-free.
- Local dev/build behaviour unchanged.
- If we later drop `next/font/google` for `next/font/local`, the
  Turbopack bug goes away and this override can be removed.

## ADR-0024 — Third-party video embeds load on click only

**Date.** 2026-10-18

**Context.** The homepage now features the "Meet your AI team" product tour
hosted on YouTube. A standard YouTube iframe pulls roughly 500 KB of player
scripts and sets tracking cookies on page load. That hurts load speed and
Core Web Vitals, and it conflicts with ADR-0021, which ships no consent banner.

**Decision.** Embed video only through `common/video-tour.tsx`. It shows the
thumbnail plus a play button, and mounts a `youtube-nocookie.com` iframe only
after the visitor clicks. The component emits its own `VideoObject` JSON-LD,
so search still sees the video.

**Consequences.** There's no YouTube cost until someone presses play, and no
cookies before then. Autoplay-on-load isn't possible. The thumbnail is
hot-linked from `i.ytimg.com`; self-host it if that domain ever becomes a
problem.

## ADR-0025 — Two-step demo form captures the email before completion

**Date.** 2026-10-18

**Context.** "Book a demo" (`/trial`) asked for eight fields at once.
viktor.com/contact-sales asks for a work email first and the details on a
second step, which lowers the effort to start and lets sales follow up with
people who drop off.

**Decision.** `TrialForm` is two steps. On **Continue** (step 1) it sends the
validated business email to the same Google Apps Script endpoint as a partial
lead (`stage: "email"`, `source: "demo-page"`). On **Book my demo** (step 2)
it sends the full lead (`stage: "details"`). The plumbing is unchanged from
ADR-0020: GET beacon plus no-cors POST, with no server route.

**Consequences.** The sheet gets one row per started request and another per
completed one. Dedupe on `email` and keep the latest `stage`. Going back with
"Change" and continuing again sends another partial row. The visitor is told
"We'll never share your email". Anyone reading the sheet must treat
`stage: email` rows as incomplete leads.

## ADR-0026 — Calendly embed for demo booking, loaded on demand

**Date.** 2026-10-18

**Context.** Demo requests ended with "we'll reach out within a day". A
scheduler turns them into booked meetings. Calendly was chosen over Cal.com
and Google booking pages because the team already knows it.

**Decision.** Step 3 of `TrialForm` embeds Calendly's inline widget
(`calendly-step.tsx`). Its script (`assets.calendly.com/.../widget.js`) is
injected only when step 3 mounts, the same on-demand rule as ADR-0024, so
the page carries no Calendly cost until someone reaches it. The step is
gated on `siteConfig.calendlyUrl`, with `null` meaning off. A booking is
detected with Calendly's `postMessage` (`calendly.event_scheduled`, origin
checked) and logged to the sheet as `stage: "booked"`.

**Consequences.** Event details beyond the URI (for example the chosen time)
need Calendly's API or its email notifications. The site only records that a
booking happened. Calendly sets its own cookies inside the iframe once step 3
loads.

**Update 2026-10-18 (ADR-0025).** The Apps Script behind the form
("Xura Waitlist Script", bound to the **Xura Waitlist** sheet, `doGet` only)
was redeployed as **Version 3** on the same deployment ID, so the site URL is
unchanged. It now **upserts one row per email** instead of appending a row
per call. Existing columns are kept and **Stage**, **Calendly Event** and
**First Seen** are added at the end. Stage only moves forward (email →
details → booked). Earlier partial rows from the append-only version remain
as they were. To roll back, use Manage deployments → edit → Version 2.

**Update 2026-10-18 (ADR-0025, v4).** The script now writes real Date values,
not ISO text, to **Timestamp** and **First Seen**, and formats both columns as
`dd mmm yyyy, h:mm am/pm "IST"` (v5 added the IST label, e.g. "18 Oct 2026, 4:52 PM IST"). The sheet time zone is set to **Asia/Kolkata**.
Existing rows were converted once with `fixExistingTimestamps()`, which is
safe to re-run. Deployed as Version 5 on the same deployment ID.

**Update 2026-10-22 (shorter form).** The form now sends `name` and `phone`
and no longer sends `firstName`, `lastName`, `teamSize` or `dataStack`. A
replacement script was drafted that finds columns by header name (adding
**Name** and **Phone** if missing), still upserts by email with forward-only
Stage, adds `doPost`, and joins `firstName`/`lastName` into Name for old
payloads. It must be pasted into the Apps Script editor and deployed as a new
version of the same deployment ID so the site URL stays the same.

## ADR-0027 — Per-page canonicals, no root loading.tsx, SEO check in CI

**Date.** 2026-10-18

**Context.** An audit of the live site found that every page's canonical
pointed to the homepage, because pages set only `title`/`description` and
inherited the layout's `/`. The sitemap listed 2 of 9 pages. Mobile LCP was
8.7 s: the hero text faded in from `opacity: 0`, a canvas loop ran from first
paint, and the empty `app/loading.tsx` put the whole page inside a hidden
Suspense div that is revealed only by a script at the end of the HTML.

**Decision.** Every route exports `pageMetadata({ title, description, path })`
for a self canonical, `og:url` and social titles. `sitemap.ts` lists every
public route, with industries derived from data. `app/loading.tsx` is
removed. LCP text slides but doesn't fade. Canvas loops start on idle, run at
30fps and pause off screen. Images ship as WebP. `scripts/seo-check.mjs` runs
in `deploy.yml` after the build and fails the deploy on errors.

**Consequences.** New pages must use `pageMetadata`, appear in the sitemap and
have one H1, or the deploy fails. A route-level loading UI, if ever needed,
must be scoped to that route and not the root. The checklist is in
[[seo-checklist]].

## ADR-0028 — Early-customer pricing shown as a struck-through list price

**Date.** 2026-11-03

**Context.** Starter and Growth get an early-customer price for the first 6
months (Starter $20, normally $50; Growth $50, normally $100), with limited
spots. Custom Flows are a $100 one-time setup per flow.

**Decision.** `PricingPlan` gains optional `listPrice` (rendered in `<del>`
with screen-reader "Was … , now"), `offer` (pill under the price, shared
`EARLY_OFFER` copy), `creditBreakdown` (a credit amount; the card lists how
many of each `CREDIT_EXAMPLES` output fit, derived, not hard-coded) and
`addOn` (highlighted add-on price). `price` stays the amount customers pay,
so the Product JSON-LD offers carry $20 / $50, never the list price. The
FAQ explains the 6-month term and Flow setup.

**Update 2026-11-03.** Custom business flows are $100 one-time setup per
flow on **every** plan (limited slots), not just Custom. The per-card
`addOn` field was removed; `CUSTOM_FLOWS` in `data/pricing.ts` drives one
full-width strip under the plan cards, and the FAQ says "on any plan".
Later the same day the setup became **$25 (list $100, struck through)** for
limited customer slots; `CUSTOM_FLOWS.listPrice` holds the $100.

**Consequences.** Ending the offer means deleting `listPrice`/`offer` and
restoring `price` and `unit` on the two plans, plus the FAQ entry. Changing
credit costs in `CREDIT_EXAMPLES` updates the Pilot breakdown automatically.

## ADR-0029 — Pilot positioned as "explore with credits", not a 1-week trial

**Date.** 2026-11-03

**Context.** The site sold the free pilot as "1 week, 100 credits" with a
"if Nora hasn't automated a flow in a week, walk away" promise. The actual
motion: users explore with 100 credits while the team identifies their core
flows and customises them, then they convert. A "week" deadline and a
self-serve automation promise misstate that.

**Decision.** Drop every "1 week" / "in a week" claim. Copy leads with "100
free credits" and "we map your core flows and set them up for you". The
headline stays "AI employees that answer, explain and act." (concrete,
self-serve); the AI-transformation angle lives in the subline ("…runs on AI
in weeks, not quarters"), not the H1. The plan keeps the name "Pilot". No
claim is made about whether the pilot expires.

**Consequences.** If a time limit is reintroduced, add it back to the Pilot
card `unit`, the pricing FAQ and the pilot band facts together.

## ADR-0030 — Privacy policy on the marketing site

**Date.** 2026-11-04

**Context.** The site collects names, emails and phone numbers (demo form →
Google Sheets), books calls through Calendly and runs Google Analytics 4 in
production, but had no privacy policy.

**Decision.** Add `/privacy`, a static page rendered from `data/privacy.ts`
(paragraph, list and two-column table blocks), modelled on established SaaS
policies: an at-a-glance summary, a Customer Data (processor) vs other
information (controller) split, tables for collection, purposes and legal
bases, sharing and retention, and rights by region (India DPDP incl.
Grievance Officer, EEA/UK, US). Service providers are named where the repo
shows them (Google, Calendly, Meta/Slack/Microsoft); hosting, AI and payment
providers are listed by category with the full list on request.

**Consequences.** The policy states commitments (no training on Customer
Data, no sale of personal information, 30-day responses, 14-month GA
retention, encryption in transit). Any product, vendor or retention change
must update `data/privacy.ts` and the effective date. Legal review is
recommended before relying on it. A cookie-consent banner for GA4 and a
privacy notice on the demo form are open follow-ups.

## ADR-0031 — Cookie consent for EU/UK visitors only

**Date.** 2026-11-04

**Context.** GA4 loaded on every page and set cookies without consent. A
banner for everyone would cut analytics numbers; the owner wanted consent
only where it's clearly required (GDPR/ePrivacy for EU/UK visitors) and
normal tracking elsewhere.

**Decision.** Region-aware opt-in. The site is a static export (GitHub
Pages), so the region is inferred from the browser timezone
(`CONSENT_REGION_TZ`: `Europe/*` plus EU/EEA Atlantic islands). Undecided
visitors in that region get no GA until "Allow all"; others get GA by
default. A stored choice always wins, in any region, and the footer "Cookie
settings" lets anyone opt out. Choice in localStorage
(`xura-analytics-consent`); no consent-management platform.

**Consequences.** Timezone is approximate: EU visitors on a non-European
timezone (VPN, travel) are tracked without asking, and some non-EU European
zones (e.g. Turkey, Ukraine) are asked. India's DPDP Act also expects consent
for analytics as its rules phase in, so revisit for Indian visitors when that
is enforced, or when EU traffic or enterprise deals grow. Alternatives if
needed later: a geo-IP consent tool, or Google Consent Mode "advanced"
(cookieless pings before a choice, needs legal sign-off).

## ADR — One VideoObject per video (2026-11-16)

**Decision:** the product tour video carries VideoObject JSON-LD on a single watch page (/platform). Other pages embedding it set `structuredData={false}` on `VideoTour` / `VideoSection`.
**Why:** identical VideoObject markup on several pages splits signals and Google picks a page arbitrarily for video results.

## ADR — Generated llms-full.txt; explicit noindex list (2026-11-16)

**Decision:** `llms-full.txt` is generated from the built HTML after every build (`scripts/llms-full.mjs`), not hand-written; `llms.txt` stays a hand-written index. Pages kept out of search are listed in `NOINDEX` in `scripts/seo-check.mjs`, which then requires them to be `noindex` and absent from the sitemap (first entry: `/trial`, a form page whose intent `/bootcamp` covers).
**Why:** a hand-written full-text copy drifts from the live copy, and AI engines would quote stale facts. An explicit list keeps the deploy-blocking SEO check strict for every other page.

## ADR — Share image is a static PNG rendered by a script (2026-11-16)

**Decision:** the Open Graph / Twitter image is `public/og-image.png`, rendered by `scripts/og-image.mjs` with `next/og`, and committed. Not the `app/opengraph-image.tsx` file convention.
**Why:** under `output: "export"` the convention route is written as `opengraph-image` with no file extension (GitHub Pages serves it without an image content type, so some crawlers reject it), and every sub-page's own `openGraph` metadata drops the inherited image. A script keeps the design in code (fonts, tokens, headline) without either problem.

## ADR — Client-side redirects from the 404 page (2026-11-16)

**Decision:** retired URLs and trailing-slash URLs are redirected by an inline script in `app/not-found.tsx` (exported as `404.html`), with a `MOVED` map for renamed routes.
**Why:** GitHub Pages serves static files only — no 301s, no rewrites — and returns `404.html` for every unknown path. A pre-paint `location.replace` is the only redirect available; Google follows JavaScript redirects. Add any future renamed route to `MOVED`.

## ADR — "Talk to us" is the primary CTA (2026-11-16)

**Decision:** every primary CTA (header, heroes, closing bands, footer, floating orb) is "Talk to us" → `/trial?talk`; "Book a 2-day bootcamp" leads only where the content is about the bootcamp. One pill per spot, no secondary text link. GA4 separates them (`cta: "talk"` vs `cta: "demo"`).
**Why:** the bootcamp is a paid two-day commitment, too big an ask for most first visits; a conversation is the lower-friction first step and still ends in the same 30-minute call. Owner decision.

## ADR — Self-hosted fonts only; Bitter removed (2026-11-16)

**Decision:** load fonts only with `next/font/local` from `src/fonts/`. The Bitter serif (`next/font/google`) is removed; Figtree is the only typeface, and `--font-display` falls back to it.
**Why:** `next/font/google` downloads the font from Google during the build; that request failed in CI and broke a deploy (PR #17's first run). Bitter wasn't rendered on any live page but was preloaded on every one, so removing it also saves a font download per visit.

## ADR — Ongoing partnership, not a quarterly cadence (2026-11-18)

**Decision:** copy never promises a fixed cadence (“one workflow per quarter”) or a hand-over after which Xura moves on. After go-live (about 2 weeks) the promise is ongoing, in a professional register: “Continuous improvement”, “our team continues to support and extend it”, “new requirements delivered as your business evolves” (not casual phrasing like “we stay with you”).
**Why:** owner — a quarterly cadence read as rationed service and “hand over, move on” read as abandonment after launch; buyers need to hear that support continues.

## ADR — Former-employer logos, never as customer logos (2026-11-18)

**Decision:** logos of companies the founders worked at appear only with an explicit label (“Our team has built products at” / “Where we’ve built”), on /about and in a slim home strip placed just above the FAQ — never directly under the hero and never as “Trusted by”.
**Why:** a logo row under a hero reads as customers; implying Microsoft or IBM are clients would cost trust when discovered. When real customer logos exist, they take the prominent slot and this strip moves to /about only.

## ADR — /ai-transformation is the why, /deployment is the how (2026-11-18)
**Context:** Both pages told the same bootcamp → build → live → improve story with near-identical steps and FAQs (owner noticed).
**Decision:** /ai-transformation speaks to leaders (why projects stall, how to pick and sequence jobs, what changes for people, decisions leadership keeps) and does not repeat the step list; /deployment is the single detailed home of the engagement steps, roles, client inputs, ownership, hosting and post-launch support.
**Consequences:** New process detail goes on /deployment only; /ai-transformation links to it. Copy uses only facts already on the site.

## ADR — Xura Pulse positioned as pre-launch market testing (2026-11-19)
**Context:** Pulse (synthetic audience testing) had no presence on the site. AuxoAI Echo sells the same category to leaders as faster market research.
**Decision:** Own page at `/pulse` under Platform, pitched to leadership, marketing and sales, domain-agnostic (owner, 2026-11-19): messages, sales/pitch decks, campaigns, pricing. Visuals are coded replicas of the product screens, not video frames. Lead with "up to 200 people live", A/B before launch, and one-to-one interviews (quant + qual together). Panels are built with Xura's team, keeping the partner-led story. Only real product frames from the pitch-deck test; no political/film demo content; no accuracy claims without owner-supplied numbers.
**Consequences:** If the product pool cap changes from 200, update `data/pulse.ts` and llms.txt.

## ADR — /apps walks through the app lifecycle with coded screens (2026-12-01)
**Context:** /apps explained apps in short grids; the owner wanted it to show how to create, set up, build and manage an app, with screens, and how the same app looks on a phone.
**Decision:** Four `SplitSection` stages (01 Create, 02 Set up, 03 Build, 04 Manage) plus a "Desktop and mobile" band, each with a coded replica (`graphics/app-builder-previews.tsx`) that reuses the Hiring pipeline data and `app-*` tokens, so the page reads as one app throughout. No screenshots: the coded screens stay sharp and match `HiringAppPreview`.
**Consequences:** If the Hiring app's figures change, update `hiring-app-preview.tsx` and `HiringAppMobile` together. Sample names (Greenhouse, Google Calendar, Slack, candidates) are illustrative.
**Update (same day):** product screens are fixed-size and scaled like images with `ScreenFit` (sizes in rem, since the root font size is fluid), never reflowed for phones (owner). Added Branding (brand-kit themes as scoped CSS classes that re-point `--app-brand*`) and Notifications (Teams, WhatsApp, email) sections.

## ADR — Shared screen kit for coded product screens (2026-12-01)
**Context:** /apps introduced fixed-size scaled screens; the owner wants the same treatment on the other product pages (starting with /workflows), and frames and chat bubbles were being copied per file.
**Decision:** All new product-screen replicas are built from `graphics/screen-kit.tsx` (`BrowserWindow`, `PhoneFrame`, `ChatBubble`, `Avatar`) at the standard sizes (desktop 40×25 or 50×31.25rem, phone 18×37rem) and wrapped in `ScreenFit`. Page-level "desktop + phone" uses `DevicesSection`. Existing shared components get an opt-in fixed mode (e.g. `FlowBuilderPreview fixed`) rather than changing their default, so other pages keep working. The home page is out of scope (owner).
**Consequences:** New pages reuse the kit; each page's screens live in their own `graphics/<page>-previews.tsx` and share one storyline (one app or workflow throughout).

## ADR — Capabilities deck: soft gate, leads to the Google Sheet (2026-12-01)
**Context:** The owner wants the orb to offer the sales deck behind an email form. The site is a static export on GitHub Pages (ADR-0022), so there is no server for an `/api` route or signed links.
**Decision:** Reuse the /trial lead pipe (ADR-0020): the browser sends the lead straight to the public Google Apps Script Web App, now shared in `lib/lead-sheet.ts`. The PDF is a soft gate — a static file at an unguessable path, disallowed in robots.txt, linked only after the form. This is the same documented exception to the "browser only calls same-origin `/api/*`" rule that /trial already uses; no secret is involved.
**Consequences:** Anyone with the link can share the PDF; to retire old links, rename the file and update `siteConfig.deckUrl`. If the site moves to a server host, swap to an `/api/deck` route with signed, expiring links. The Apps Script must accept the `source`, `stage` and `page` fields (it already receives `source` from /trial).

## ADR — Deck prompt on phones is a bar, not a pop-up (2026-12-01)
**Context:** The desktop orb auto-opens the deck form after 20 s; the orb is hidden on phones. A pop-up that covers the page on mobile is an "intrusive interstitial" for Google and can lower rankings.
**Decision:** On phones, a slim bottom bar appears after 20 s; the form opens only when tapped, as a bottom sheet. Timer logic lives in one hook (`useDeckAutoOpen`) shared with desktop, and it waits for the cookie banner to close so the two never stack.
**Consequences:** One prompt per visit across both layouts. To change the delay or skip list, edit `hooks/use-deck-auto-open.ts`.
**Update (same day):** delay shortened to 7 s for both layouts (owner).

## ADR — Lead sends must survive the page unloading (2026-12-02)
**Context.** Deck leads from phones were missing from the sheet: the fire-and-forget send raced the PDF download, which some phone browsers open in place of the page, cancelling the request.
**Decision.** `sendToSheet` POSTs with `keepalive: true`, and any download or navigation right after a send waits `SHEET_SEND_GRACE_MS` (400 ms). Honeypots use a non-semantic name that autofill and password managers skip; a filled honeypot drops the lead but never blocks the visitor's download.
**Consequences.** Still no confirmation from the Apps Script (no-cors), so verify in the sheet. Rows may still arrive twice (GET beacon + POST), as before.

## ADR — Deck leads in their own sheet tab (2026-12-02)
**Context.** The Apps Script upserts one row per email. Deck downloads in the same tab as /trial leads would overwrite a booked lead's Source, and `deck` is not one of the trial stages.
**Decision.** One script, one URL: the script routes `source: "capabilities-deck"` to a `Deck Downloads` tab (one row per email, `Downloads` counter), everything else to the first tab. The script source is kept in the vault ([[lead-sheet]]) since Apps Script isn't in the repo.
**Consequences.** No site change. Any script edit must be republished as a new version of the existing deployment, never a new deployment (new URL).

## ADR — Creator page stands apart (2026-12-20)

**Context.** Owner wants an early-interest page for a B2C product: Pulse for YouTube creators. Creators distrust B2B branding, and the owner asked for a page "completely B2C and very creative, unlike the rest of the product pages".

**Decision.** `/pulse/creators` is a standalone sub-brand inside this repo:
- its own scoped look ("VHS Late Night") built on the same three-tier tokens (`vhs-*`), with its fonts (VT323, Monoton) loaded only by its view and resolved through the `.theme-vhs` scope class;
- no site nav or footer, and the Xura orb and deck prompt are hidden (`isStandalonePage` in `lib/standalone-pages.ts`, used by `SiteWidgets` in the root layout). A route-group second root layout was rejected: it would mean moving every existing route;
- "Pulse is made by Xura" appears only in the footnote;
- `noindex` and out of the sitemap until the test is done.

**Consequences.** Every spring/semantics/token rule still applies. Other standalone pages can be added to `STANDALONE_PATHS`. Leads share the one lead sheet with `source: "pulse-creators"`.

Addendum (2026-12-20): a second design, "Screening Room" (`/pulse/creators/screening-room`), sits under the same prefix so the owner can compare it with the VHS page; both post `source: "pulse-creators"` with their `placement`. Keep one and delete the other before launch (or A/B them by link, adding a `variant` field to the lead).

Addendum (2026-12-20, media): the creator's world uses real stock media (Pexels video loop + photos, `CREATORS_MEDIA`); the synthetic audience stays drawn (canvas silhouettes). Photos of a crowd would imply real viewers, so the audience is never photographic.

## ADR — Live previews without deploying (2026-12-20)

**Context.** GitHub Pages deploys only `main` (production). The owner wants to review motion (the Screening Room hero) before anything is pushed, and the static HTML snapshots used so far can't run JavaScript.

**Decision.** Preview builds set `PREVIEW_RELATIVE=1`, which makes `next.config.ts` use `assetPrefix: "."`. The page under review is exported, its `/assets/` and `/_next/` references rewritten to relative paths (the folder is renamed `next/`, since the host reserves `_`-prefixed names, and Next's script-path check is patched to match), and the folder is hosted as a private claude.ai page. Not committed; production builds are unaffected.

**Consequences.** Reviews see the real code running. Forms can't reach the lead sheet from the preview host (blocked by its content policy), so no test leads are created. A hydration warning appears in the preview only, from the changed asset paths.

Addendum (2026-12-20, styling): the owner reversed the separate creator look. The Screening Room now uses Xura's own styling (palette, Figtree light display type, FlowField bands, pills) through `.theme-sr` / `.theme-sr-dark`, which re-point the page's sr-* roles onto Xura tokens. It stays standalone (no site nav or widgets; Xura logo in its header).

Addendum (2026-12-20, dark only): the Screening Room is dark throughout (owner). Xura's type, pills and FlowField bands stay; the whole view uses `theme-sr-dark`.

## ADR — Creator brand "Pre-Screen" on top of Pulse (2026-12-21)
- **Context:** the B2C creator page needs a consumer-facing name; the engine is Xura Pulse (B2B).
- **Decision:** brand the creator offer as **Pre-Screen**, credited "Powered by Xura Pulse". The brand is copy only (`SCREENING_HERO.brand`); code, routes (`/pulse/creators/...`) and the lead-sheet `source` keep the Pulse name so data and URLs stay stable.
- **Consequences:** the product-screen replicas still show Pulse's own UI (that is the engine). If the page ships at its own URL later (e.g. `/pre-screen`), add a route that reuses the same view.

## ADR — Pre-Screen leads with a free report on a posted video (2026-12-21)
- **Context:** creator review of the page: no proof the synthetic audience is accurate, the payoff came three screens down, the ask ("Grab a seat") was vague. The marketing site is a static export with no backend, so an instant on-page test isn't possible.
- **Decision:** a hand-run (concierge) offer. Creators paste a YouTube link to a video **they've already posted** plus email and tick "it's my channel"; the team screens it in Pulse and emails the report within 12 hours (first 50 videos; the promise went 48 → 24 → 12 hours on 2026-12-21 as the owner confirmed the run is near-instant). A posted video lets the creator check the report against YouTube Studio, which is the proof the page lacked, and gives Xura backtest data. Pre-posting use (unlisted cut) is the follow-up ask.
- **Consequences:** `CreatorWaitlistForm` gains `ask="video"`; new `ScreeningOffer` section; capacity is the team's time. The comparison graphic is a labelled illustration until early access produces a real one. An automatic teaser (serverless backend, upload, LLM, abuse limits) is the next step only if enough creators send videos.

## ADR — Pre-Screen gets its own brand (2026-12-21)
- **Context:** the owner wants Pre-Screen treated as a new product, not a Pulse sub-page.
- **Decision:** a Pre-Screen identity inside Xura's dark styling: a mark (screen, play button, coral playhead stopped part-way) and a wordmark whose hyphen is the playhead; `playhead` (Xura orange-600) as the one brand colour; Figtree light display type; Xura endorses ("by Xura AI"; was "Powered by Xura Pulse"). Code: `components/brand/pre-screen-logo.tsx` (tokens only) and a route favicon `app/pulse/creators/screening-room/icon.svg` (hex written out, a favicon can't read CSS). The brand book (logo rules, colour, type, voice) is a Design System artifact, "Pre-Screen brand", outside the repo.
- **Consequences:** supersedes the "brand is copy only" part of the Pre-Screen naming ADR above; routes and the lead `source` still keep the Pulse name.

## ADR — Pre-Screen's "slots left" is a real count, read from the lead sheet (2026-12-21)
- **Context:** the owner asked whether the counter could start at a made-up number (e.g. 78 of 100) for urgency. A number of slots that isn't real is fake scarcity: deceptive under FTC guidance and EU/UK consumer law, and it would undercut a page whose pitch is "check us against your own analytics".
- **Decision:** a real cap of **50** free reports. The browser reads the count from the lead-sheet Apps Script (`GET ?action=slots` → `{ data: { taken, cap } }`, cached 60 s): creator rows with a video link and the my-channel tick. The page shows "Free report · N of 50 left" only when it has that number, otherwise just the cap ("50 videos only"); when it reaches 0 the copy and button switch to joining the next batch. This is the second browser-to-Apps-Script call, the same public endpoint as `sendToSheet` (ADR 2026-12-01 exception to same-origin `/api/*`, since the site is a static export); it returns a public number only.
- **Consequences:** the script needs the 2026-12-21 update in [[lead-sheet]] (creator tab, `video` stage, `slots` action) deployed by the owner; until then the page shows the cap only. `CREATOR_CAP` (script) and `FREE_REPORTS.cap` (site) must stay equal. One free report per email (the sheet upserts by email).

## Addendum — "Pre-Screen by Xura AI" (2026-12-21)
- Owner: the name is **Pre-Screen by Xura AI**; the footer credits the legal entity **Xurian Labs LLP**. The endorsement is "by" + the Xura AI lockup (header and footer); "Powered by Xura Pulse" is dropped from creator-facing copy (Pulse stays the engine, named in code and these docs only). Supersedes the endorsement line in the two Pre-Screen brand ADRs above. Brand book updated to match.

## ADR — Pre-Screen samples localised for South Indian creators (2026-12-21)
- **Context:** owner asked whether the "$500 gaming PC" sample is relatable for a South Indian audience. Dollars, PC building and Western names/comments read as an American channel.
- **Decision:** one sample story still runs through the page, now "I tested 5 phones under ₹20,000" (Telugu & Tamil tech; same 8:24 curve, moments and numbers so everything still agrees). Niche tabs: Tech (phones), Movies (FDFS review, replaces Gaming), Education (SIP vs FD), Cooking (pressure-cooker biryani, replaces Lifestyle). Rupees everywhere, Indian names, light Telugu/Tamil code-mixed viewer quotes and bubbles. Footage and thumbnails swapped to match (Pexels: presenter to camera, phone unboxing, phone at night; phone flat lay).
- **Consequences:** no claim yet that Pulse understands Telugu/Tamil/Kannada/Malayalam audio; add "Works with … videos" only once the product team confirms. Fictional titles only (no real films).

## Addendum — Pre-Screen sign-up: one full form, no popup (2026-12-21)
- Tried: link in the hero, then a popup (like the deck download) for email and the optional questions. Owner: easier to show the full form up front in the last section. Now the hero keeps one link field that hands off (prefill + scroll + focus) to `PreScreenSignup` in the closing band, where everything is visible at once and one submit sends one complete row (`stage: "video"`). People see what they agree to before giving an email, and the lead sheet gets the optional answers in the same row. `report-dialog.tsx` deleted; `CreatorWaitlistForm` is VHS-only again.

## Addendum — Pre-Screen identity: type-only wordmark, main site footer (2026-12-21)
- Owner rejected two rounds of icon marks ("old school", then "think out of the box") and asked for something type-heavy with no icon. Chosen: the "scrub bar" wordmark, refined to read **"Xura prescreen"** (Xura medium + "prescreen" black lowercase over a scrub bar, coral under "pre"). The header shows only this; the page ends with the main site footer, which carries the Xura endorsement and the Xurian Labs LLP line. The screen-and-play mark, its favicon and the "by Xura AI" header credit are retired. Running text still writes the name "Pre-Screen".

## ADR — Pre-Screen lives at /prescreen, indexable, with a free tool and guides (2026-12-21)
- **Context:** owner asked how to approach SEO for creators and then "do all changes, URL /prescreen". The page sat at a design-test URL (`/pulse/creators/screening-room`), noindex and out of the sitemap, so it could not rank.
- **Decision:** `/prescreen` is the indexable creator page (in the sitemap, canonical, SoftwareApplication + BreadcrumbList JSON-LD, title "Pre-Screen: test your YouTube video before you post", keyword headings, two new FAQs on why viewers leave and testing thumbnails). Supporting pages for search intents the landing page can't cover: a free client-side **thumbnail tester** (`/prescreen/thumbnail-tester`) and **guides** (`/prescreen/guides/[slug]`: why viewers leave, testing a video before posting, A/B testing thumbnails), all linked from a "Free for creators" block. The old test route is removed (it was only shared through the preview); the VHS design stays at `/pulse/creators`, noindex, listed in `NOINDEX` in `scripts/seo-check.mjs`.
- **Not done here (needs data or the owner's accounts):** retention benchmarks by niche (wait for real pilot numbers), creator-channel videos and community posts, Search Console setup, keyword volumes (check in Keyword Planner / Ahrefs).
- **Consequences:** `seo-check` passes all 37 pages with no errors. `STANDALONE_PATHS` includes `/prescreen`. New guides are data-only additions to `PRESCREEN_GUIDES` (sitemap picks them up).

## Addendum — "Prescreen", one word (2026-12-21)
- Owner: the name is **Prescreen** everywhere (and the verb "prescreen"), not "Pre-Screen": page titles, copy, buttons ("Prescreen my video"), structured data, screen-reader text, the brand book. Supersedes the "capital P, capital S, one hyphen" rule. Routes and the lead `source` are unchanged; component names (`PreScreen*`) stay as code identifiers.

## Addendum — Prescreen takes any YouTube video, Shorts included (2026-12-22)
- Owner: don't limit the free report to posted videos (creators also want to test what they're about to publish), and Shorts are supported. Instagram Reels and TikTok are the "coming next" formats. Supersedes "a video they've already posted" and "long-form first" in the free-report offer; the posted-video check against YouTube Studio stays as the accuracy proof.

## Addendum — Prescreen pages use a minimal footer (2026-12-22)
- Owner: drop the quick links on Prescreen only and keep the animated logo. Creators arriving from ads have one job (submit a video), and the full footer's links are for B2B visitors. Privacy, Contact and Cookie settings stay because the page collects emails and EU/UK visitors must be able to change consent. The full footer stays everywhere else for navigation and internal links. Supersedes "the page ends with the main site footer" (2026-12-21).

## Addendum — Prescreen sign-ups land on /waitlist (2026-12-23)
- Owner: a success page at `/waitlist` for people who filled in the form. A page of its own also gives ads a clean conversion to count (a view of `/waitlist`), next to the existing `generate_lead` event; count one of them, not both. The form reaches it with a full page load on purpose (Google Ads counts page loads): don't switch it back to a client-side route change. It is noindex, promises the 12-hour report only to people who just took a slot, and carries no personal data in the URL.
