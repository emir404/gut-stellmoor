---
site: https://www.gut-stellmoor.de/
domain: gut-stellmoor.de
built: 2026-06-29
source_wiki: wikis/gut-stellmoor-de.md
status: built
---

# Gut Stellmoor — Build Decision Log

Audit of the `/create` build. Stack: Next.js 16.2.9 (App Router, Turbopack) · React 19 · Tailwind v4 (`@theme`, no config) · `next/font` · `next/image` · bun. Goal driving every decision: **be the #1 place to buy eggs in/around Hamburg** → eggs are the hero and local SEO/GEO is first-class. Identity is the fresh **"Eggshell & Yolk"** system the owner asked for (not a clone of the old Squarespace site).

> **Update — Design overhaul (v2, "crisp modern").** The original v1 build below was structurally sound but read as generic / "AI-generated": one monotonous section rhythm repeated ~7×, a colored-italic accent word in nearly every heading, placeholder-grade cards, a muddy beige-on-beige palette where the gold never appeared, and visibly-AI photography (a Frankenstein field image). It was rebuilt into a **crisp-modern** system on a **refined-warm** palette with **art-directed** imagery (all three user-confirmed). Routes, copy facts, SEO/JSON-LD and the owner edit surface (`products.ts`, `site.ts`) were preserved. The v2 changes are documented in **"## Design overhaul (v2)"** at the foot of this log; where v1 notes below conflict, v2 wins.

## Page structure (and why)
**Homepage** (`src/app/page.tsx`) — single strong marketing page:
1. **Hero** — full-bleed generated egg photo + Ken-Burns, eggs-led headline, trust strip (est. 1925 · Freiland · täglich 7–20). Eggs + Hamburg in the H1 for SEO and positioning.
2. **Availability — "Jetzt frisch im Hofladen"** — the owner-editable "what's on the shelf today" grid (driven by `jetztImHofladen` flags) + a date-aware "Gerade: <Saison>" badge. Directly fulfils the requested self-updatable section.
3. **Eggs feature — "Eier, wie sie sein sollten"** — the main line: Hühnermobil, daily freshness, Nudeln. Links to `/eier`.
4. **Seasons — signature interaction** — date-aware tabbed rail; current season auto-selected, others tappable. The brother's seasonal structure, built to scale (add one array entry).
5. **Heritage — "Seit 1925"** — Karstadt → Haake 1955 stats. Trust/credibility.
6. **Farm band** — full-bleed estate photo (coop, hens, sweetcorn, pumpkins) as an editorial break.
7. **Visit (`#besuch`)** — hours, NAP, tel/mailto, Google-Maps embed, "Route planen". The conversion goal (the shop is Verkauf ab Hof — no e-commerce, so the CTA is *visit*).
8. **CTA** — closing green band, "Route planen" + call.

**Subpages:** `/eier` (deep-dive: husbandry, freshness, FAQ via native `<details>`), `/saisonales` (full four-season board, current season flagged, self-pick callout), `/impressum` (real legal data), `/datenschutz` (accurate baseline matching the site's actual no-tracking footprint). SEO routes: `sitemap.ts`, `robots.ts`.

Routes added beyond a single page only where justified: the two product subpages (explicitly requested) and the two legally-required German legal pages.

## Copy choices (German, warm "du", confident-premium)
- H1: **"Die *frischesten* Eier vor den Toren Hamburgs."** — aspirational (not a false factual claim), italic Fraunces accent on "frischesten".
- Honest geo framing: "vor den Toren Hamburgs", "Hofladen · Ahrensburg bei Hamburg" — Hamburg intent without faking a Hamburg address.
- Section heads lean editorial: "Eier, wie sie sein sollten", "Was gerade auf dem Feld wächst", "Ein Gut mit Geschichte", "Komm vorbei — wir haben täglich frisch."
- No invented prices ("Preis im Hofladen" placeholder), no unsupported claims. Stallpflicht line kept factual and trivially editable.

## Tokens → CSS (`src/app/globals.css`)
Raw vars in `:root` (`color-scheme: light` — the site is light-only); `@theme inline` maps semantic colors + fonts to utilities; plain values for radius/shadow. Fonts wired in `layout.tsx`: **Fraunces** (variable, normal+italic) → `--font-fraunces`, **Hanken Grotesk** → `--font-hanken`, both `next/font/google` self-hosted.

**Used as-is from the wiki:** primary `#2F4733`, secondary `#1C2A21`, accent `#E3A23A`, background `#FAF6EE`, surface `#F2EADB`, text `#211E18`, muted `#766E60` (→ tuned to `#6F6757` for a touch more contrast), border `#E4DAC8`; radius 6/10/16/24; warm-tinted shadows; Fraunces + Hanken Grotesk.

**Derived / added (noted):**
- `--surface-2 #ECE2D0` — a deeper cream for layering.
- `--primary-hover #253828`, `--accent-hover #D2922C` — darker shades of primary/accent for hover states.
- `--on-primary` = background eggshell; `--on-accent` = text charcoal; `--on-secondary #F3ECDD` — readable foregrounds on brand fills (AA-checked).
- **Overlay tokens** `--overlay #16211A` / `--overlay-fg #F7F3EA` — a fixed dark scrim + light text for full-bleed image bands (farm band), so the warm photo stays vivid with legible text. Added after QA showed a plain eggshell scrim washed the photo out.

## Signature & motion
- **Signature interaction:** the date-aware seasonal rhythm (homepage tabbed rail + `/saisonales` board), current season computed client-side from the visitor's date.
- **Motion language:** staggered blur-rise scroll reveal (`cubic-bezier(0.16,1,0.3,1)`, ~80–120 ms stagger, fires once) via `IntersectionObserver` (`components/reveal.tsx`); JS-free `animate-rise` for the above-the-fold hero; slow hero Ken-Burns. All gated by `prefers-reduced-motion`; a `<noscript>` rule reveals everything without JS.
- **make-interfaces-feel-better applied:** concentric radii, `img-outline` on photos, `tabular-nums` on hours/prices/years, `active:scale-[0.96]` on buttons, `text-wrap: balance` headings / `pretty` body, `-webkit-font-smoothing: antialiased`, visible `:focus-visible` rings, ≥44px touch targets.

## Brand showcase (`BRAND_SHOWCASE.md`) — generate hero + 2 accents (user-approved)
Model: **`fal-ai/nano-banana-2`** via the `genmedia` CLI (Nano Banana 2 has no negative-prompt field, so "avoid" terms were folded into each prompt). All `output_format=jpeg`, no text baked in, palette-locked.

| Asset | Aspect | Decision / concept | Gate |
|---|---|---|---|
| `public/showcase/hero.jpg` (1376×768) | 16:9 | Golden-hour free-range eggs in a wooden bowl on a farmhouse table; pasture + mobile coop behind; negative space upper-left for the headline. | **Pass** (on-palette, no text, composition leaves text room) |
| `public/showcase/eggs.jpg` (1200×896) | 4:3 | Speckled eggs in an open carton with straw + wheat, warm window light, estate-green curtain. | **Pass** |
| `public/showcase/field.jpg` (1200×896) | 4:3 | Sunlit estate: mobile coop, free-range hens, sweetcorn, pumpkins, historic farmhouse. | **Pass** — single frame covering coop + hens + the two seasonal crops + the estate |

No regenerations needed; no CSS fallback used. Wired via `next/image`: hero = Ken-Burns hero bg; eggs = eggs-feature + `/eier`; field = farm band + `/eier`. Assets persisted under `public/showcase/` (served locally, not hot-linked). Generation skill (gallery) session: `~/.genmedia/gallery/sessions/594c0fd0725c`.

## SEO / GEO
- Per-page `metadata` (title/description/canonical/OpenGraph); `metadataBase` set; `<html lang="de">`; `theme-color` (light/dark).
- JSON-LD: `LocalBusiness`+`Farm`+`GroceryStore` with real NAP, geo, daily `OpeningHoursSpecification`, `areaServed` (Hamburg/Rahlstedt/Walddörfer/Ahrensburg/Stormarn…), `Offer`s, Instagram `sameAs`; `WebSite`; per-subpage `BreadcrumbList`.
- `sitemap.ts` + `robots.ts`; descriptive German `alt` text on all imagery; semantic landmarks/headings.

## QA results
- `bun run build` clean; all 10 routes prerendered **static**; TypeScript passes.
- `next start`: every route 200; raw **and** `next/image`-optimized images 200 (sharp present).
- Token audit: no hardcoded brand values in components — the only hex literals are the two `theme-color` metas in `layout.tsx` (browser chrome reads them before CSS, so they cannot reference CSS vars; they mirror the `--background` light/dark tokens).
- Verified visually (headless Chrome, CDP full-page): homepage, mobile (414px), `/eier`, `/saisonales`. Light-only; signature season highlight correct (built/tested in summer → "Sommer" auto-selected with gold "Jetzt").
- AA contrast pass; two `text-muted/80` labels raised to full `text-muted` after a contrast check on cream cards.

## Deviations & TODOs
- **Hand-rolled token-pure primitives** (Button/Badge/Container + native `<details>` for FAQ) instead of initializing shadcn/ui — keeps the token audit clean and avoids Tailwind-v4/Next-16 init friction. Justified deviation from the skill's shadcn suggestion; dependency surface stays at just next/react.
- **Owner edit surface:** `src/lib/products.ts` (heavily German-commented) is where Johannes adds products / toggles `jetztImHofladen` / tags seasons; `src/lib/site.ts` holds NAP, hours, geo, keywords. No code knowledge needed for routine updates.
- **TODOs for the owner:** confirm exact geo coordinates in `site.ts` (currently approximate for Stellmoor); add egg prices when set (`preis` fields, currently `null` → "Preis im Hofladen"); replace generated showcase photos with his own when they arrive (drop-in replace `public/showcase/{hero,eggs,field}.jpg`); have `/datenschutz` reviewed and extend it if forms/shop/analytics are ever added; USt-IdNr. shown as "in Beantragung".
- **Google Maps embed** loads from Google on scroll (disclosed in `/datenschutz`); for stricter GDPR a click-to-load consent gate could replace the iframe later.
- `genmedia`'s `--download` flag didn't write files; assets were fetched from the run's gallery `data.json` URLs and saved to `public/showcase/`.

---

# Design overhaul (v2 — crisp modern)

A full visual + structural redesign (copy facts, routes, SEO/JSON-LD, and the `src/lib` edit surface preserved). Direction (user-confirmed): **Crisp modern** structure · **refine the warm palette** · **art-direct the photos**. Bridge idea: keep **Fraunces** for warm heritage display, deploy **Hanken Grotesk** as a crisp tracked-caps label/spec/UI system; that pairing is what lets "crisp modern" and "1925 family farm" coexist.

## Foundation (`globals.css`, `layout.tsx`)
- **Palette refined for contrast & pop:** background → truer paper white `#FBF8F1` (was `#FAF6EE`); foreground → deeper ink `#17150F` (was `#211E18`); new `--card #FFFFFF` so cards lift off the paper (crisp white-on-warm); crisper hairlines `--border #E7DCC8` + new structural `--border-strong #D6C8AC`; **gold promoted to a true signature** (`--accent` kept, plus `--accent-soft #F7E8C8`, `--accent-line #E9B860`, `--on-accent #1F1A10`) used decisively for dots, chips, rules, the timeline nodes, the seasonal "now" marker and the CTA button — never as low-contrast text.
- **Type:** loaded Fraunces variable axes `opsz`/`SOFT`/`WONK` via `next/font` (`axes: ["opsz","SOFT","WONK"]`); display headings use `opsz 110–144`, low `SOFT`/`WONK` for a sharper cut. New `.label` utility (Hanken tracked caps) + `.display` lockup; `.eyebrow` retired.
- **Radius tightened** (cards/buttons → md/lg; full-pill default dropped), **shadows** made crisper/tighter, and **motion** retuned: `.reveal` now `translateY(12px)` + `blur(3px)` at `0.55s`; hero ken-burns replaced by a quiet `.animate-plate` settle. Reduced-motion + `<noscript>` guards kept.

## Imagery — art direction
- **Regenerated `field.jpg`** (`fal-ai/nano-banana-2`, 3:2) with a single-subject brief — one mobile coop + free-range hens on clean pasture — killing the v1 Frankenstein farmhouse / floating-pumpkins frame. Passed gate first try.
- **Baked one unified warm grade** into all three showcase images via a `sharp` script (modulate brightness/−saturation/warm hue → linear contrast → soft-light gold wash → vignette) so they read as "shot by one photographer," hiding generative tells. Originals kept in scratchpad.
- New **`Plate`** primitive (`ui/plate.tsx`) is the only way photos enter the site: fixed aspect + crisp 1px ring + radius, with a **motif-tile fallback** so photoless products have a considered slot. Added optional `bild` to `Produkt` so the owner's real photos drop straight into the same frame.

## System & primitives
- New **`Section`** shell (tone `paper`/`surface`/`card`/`ink`, rhythm scale, hairline `divide`) enforces one grid + deliberate tonal alternation → the "seamless" backbone. New **`Kicker`** (numbered `Nº 01` index + gold hairline) opens each section.
- **Button** → crisp solid system (rounded-md, strong contrast, gold = the one conversion CTA). **Badge** → crisp chips + a gold "live" dot. **ProductCard** rebuilt: white card, motif/photo plate header, real hierarchy (name → category → status chip), hover lift + gold top-rule. `media-text`, `page-header`, `section-heading`, `faq` refreshed onto the system.
- **Header** → light/paper sticky bar, hairline border, solid green brand mark with gold egg, underline active-nav, elevate-on-scroll. **Footer** → crisp structured columns + gold hairline.

## Section archetypes (varied rhythm, one grid)
Split-grid **hero** (no scrim; text left, framed plate + floating live chip right; italic accent used once, here only) · crisp **availability** strip with live gold dots · **eggs** product-spec layout (label/value rows, not a checklist) · **seasons SIGNATURE** rebuilt as a date-aware **segmented control** with a sliding indicator + animated panel (current season auto-selected & marked "Jetzt") · **heritage** horizontal timeline (1925 → 1955 → Heute on a hairline rail) · graded full-bleed **farm band** with gold rule + crisp caption · **visit** bordered info panel + framed map · confident green **CTA** with the gold button as closer. Subpages (`/eier`, `/saisonales`, legal) propagated onto the same system; the colored-italic tic removed everywhere except the hero.

## QA (v2)
- `bun run build` clean — all 10 routes static, TypeScript passes; Fraunces axes accepted.
- Token/class audit: no stray hex (only the unavoidable `theme-color` meta), no leftover `.eyebrow`/`.img-outline`/`animate-kenburns`.
- CDP full-page captures (light emulated, reveals forced) at 1440 / 390 / subpages — split hero, white cards, gold signature, graded photos, segmented control (Sommer auto-active), timeline and elevate-on-scroll all verified; mobile stacks cleanly with the hero chip correctly hidden.
- All routes + raw and `next/image`-optimized images return 200. AA holds (ink/paper ~16:1, muted/paper ~6:1, ink/gold ~7.6:1); gold restricted to fills/rules/dots.

---

# Feature pass — Hühnermobil video, scrollytelling & painterly layer

User-requested: highlight the owner's own video, tell **what he's most proud of** as a scrollytelling section, and add a **painting-style brand identity** via genmedia. Key insight that shaped the build: the homepage video and "most proud of" are the **same story** — the free-range laying hens in the mobile coop (*Hühnermobil*) — so they were merged into one centerpiece (the egg-spec detail stays on `/eier`).

## The video (owner's clip, self-hosted)
- Source: the homepage clip on Squarespace's "Alexandria" CDN (`alexandriaLibraryId 6662092a27347a5efd19e9d0`, asset `911c6bc6-…`, 9:16, 18.7s, H.264). Caption on the live site: *"Ein Einblick in den Auslauf unserer Legehennen."*
- The `{variant}` URL isn't directly fetchable, but the HLS master resolves at `…/911c6bc6-…/playlist.m3u8` (AES-128, byte-range segments with no extension). Pulled the 1080×1920 rendition with `ffmpeg -extension_picky 0 -allowed_extensions ALL` (ffmpeg auto-decrypts the AES key).
- Encoded video-only (site plays muted) → `public/video/huehnermobil.mp4` (libx264, **720×1280**, crf 30, `+faststart`, `yuv420p`, **4.6 MB**) + real first-frame poster `public/video/huehnermobil-poster.jpg`. A VP9 webm came out larger than the H.264, so it was dropped (mp4 only).

## Scrollytelling centerpiece (`<Huehnermobil>`, replaces `<EggsFeature>`)
- Same homepage slot, **Kicker `Nº 02`**, `tone="surface"` — page rhythm/numbering preserved. A **painted hen study** (`huehnermobil-art.jpg`) is **pinned** (`lg:sticky lg:top-24`, centered in a `h-[calc(100dvh-7rem)]` flex wrapper) while four chapters scroll past it; the active chapter stays bright, the rest dim/blur; a caption overlay (FarmBand scrim recipe) tracks the active chapter. Mobile: no sticky, media on top, chapters stacked bright.
- **The owner's clip leads the hero** (`<Hero>` media column, replacing the eggs `Plate`; 9:16, height-clamped, the rotating `Seal` kept) — so the page shows the video once, in its most prominent spot, with the painted story below. `FarmVideo` is unchanged; it's now imported by the hero instead of the scrolly.
- New files: `sections/huehnermobil.tsx` (server), `sections/huehnermobil-scrolly.tsx` (client orchestrator), `ui/farm-video.tsx` (the single way video enters the site — Plate's frame recipe + muted autoplay gated by `prefers-reduced-motion`, accessible play/pause, caption slot), `use-active-step.ts` (re-firing IntersectionObserver over a centered band `rootMargin: -45% 0 -45%`, `Math.min(live)` for a monotonic active step; `enabled=false` on SSR/reduced-motion so all chapters render bright).
- **Sticky discipline:** nothing in the sticky subtree is wrapped in `<Reveal>` (its `will-change`/`transform` would create a containing block and break `position: sticky`); `Reveal` is used only on the heading and the `/eier` CTA. Chapters are not `Reveal`-wrapped — the active-step dim *is* their motion.

## Painterly brand layer — "Hofmalerei" (genmedia)
- Documented as a new `illustration` block in the wiki tokens. Model **`fal-ai/nano-banana-2`** (no `negative_prompt` field → palette + avoid-terms folded into the prompt). Shared spine: *"Loose impressionist oil painting with visible brushstrokes and palette-knife texture, golden-hour light."* Shared lock: palette = estate green `#2F4733` · yolk gold `#E3A23A` · eggshell cream `#FAF6EE` · near-black `#211E18`; *"No text/words/letters/numbers/logos/watermark. Avoid photographic realism, cold/blue grading, neon/oversaturated colors, cartoon/clip-art."*
- Four images (genmedia returns `result.images[0].url`; `--download` doesn't write, so each was curled into `public/showcase/`). All passed the on-brand gate first try (loose oil, locked palette, no text):
  1. `estate-1925.jpg` (3:4) — historic 1925 estate (Gutshof) at golden hour, flower & veg beds → **Heritage** (composed plate: painting + gold `1925` overlaid via the overlay scrim).
  2. `band-painted.jpg` (16:9) — green Hühnermobil + free-range hens on a wide sunlit meadow → **FarmBand** (replaced `field.jpg`).
  3. `saison-painted.jpg` (3:2) — sweetcorn rows + self-pick flower field at dusk → **Saisonales** (framed Plate by the SeasonsRail).
  4. `huehnermobil-art.jpg` (4:5) — intimate study of one hen in sunlit grass by the coop → **pinned** in the **Hühnermobil** scrollytelling section (the clip moved to the hero).
- Photography kept for products (`hero.jpg`, `eggs.jpg`) so freshness still reads as real; the painterly set is a signature accent, not a replacement. Note: `imagery.doNotUse` still forbids cartoon/clip-art in *photos* — the `illustration` layer is deliberate fine-art oil, a distinct medium, and likewise forbids cartoon/clip-art.

## QA
- `bun run build` clean — all 10 routes static, TypeScript passes. `tsc --noEmit` clean. ESLint adds **no new** findings (the 7 errors are the pre-existing `set-state-in-effect` pattern in `reveal.tsx`/`current-season.tsx`).
- SSR check (served build): the single `<video>` renders in the **hero** (before the `#huehnermobil` section); all 4 chapters render with `data-active="true"` (bright by default → correct no-JS/reduced-motion fallback); `<video>` has **no `autoplay`** attr (muted/loop/playsInline/poster, programmatic play); `lg:sticky` present; all 6 new assets (`/video/*`, 4 paintings) return 200.
- Not verified visually (no local headless browser): the live scroll pinning / active-dim / autoplay interaction — check with `bun dev`.
