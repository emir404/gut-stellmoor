---
site: https://www.gut-stellmoor.de/
domain: gut-stellmoor.de
status: ready
generated: 2026-06-29
---

# Gut Stellmoor — Wiki

## Company Profile

### Overview
Gut Stellmoor is a historic, family-run **estate farm (Gut)** on the northeastern edge of Hamburg — in **Stellmoor near Ahrensburg** (Kreis Stormarn, Schleswig-Holstein), bordering the Hamburg districts of Rahlstedt and the Walddörfer. It sells fresh, regional produce **direct from the farm** through a self-service farm shop (**Hofladen**, "Verkauf ab Hof"), open **daily 7:00–20:00**.

The hero product — and the owner's explicit business goal — is **eggs**. The brief is unambiguous: become **the #1 place to buy eggs in and around Hamburg.** Every page should make eggs the star and make it effortless for Hamburg locals to find, trust, and visit the farm. This is a brand-new build replacing a thin Squarespace starter; the owner will **supply more content and images over the coming days**, so the site must be **easy to extend** (season-keyed data, obvious placeholder slots).

### Heritage & proof points
- Built in **1925 by Rudolf Karstadt** (founder of the Karstadt department stores) to supply his stores with vegetables, flowers and farm produce.
- Taken over by the **Haake family in 1955**; family-run ever since. Current owner: **Johannes Haake**.
- ~100 years of estate heritage is the brand's central trust asset — lead with it.

### Products & offerings
**Current (already sold):**
- **Frische Eier** — fresh eggs from hens in a **mobile coop (Hühnermobil / Mobilstall)** with daily access to a vegetated outdoor run (free-range in spirit; a temporary indoor-housing order — *Stallpflicht* due to avian flu — may apply at times, so make that note easily editable). Hens are fed a layer mix of corn, wheat and alfalfa hay and forage grass, seeds and worms. Sold fresh daily. **This is the main line and the hero.**
- **Nudeln aus eigenen Eiern** — pasta made from the farm's own eggs.
- **Zuckermais** — sweetcorn, grown with "Doppelnutzung" (dual-use cultivation).
- **Honig** — regional honey.
- **Kartoffeln** — potatoes.

**New (per the owner's roadmap — must be added):**
- **Blumen zum Selbstpflücken** — a **self-pick flower field**: simple cut flowers visitors pick themselves on the field (deliberately *not* a florist / garden-centre arrangement).
- **Kürbisse** — pumpkins, incl. from the field in autumn.

### Required site structure (build brief for `/create`)
1. **Homepage** — eggs-forward hero (heritage + #1-eggs positioning) **plus a self-updatable "Aktuell verfügbar / Jetzt im Hofladen" availability section** the owner can edit himself by season. Implement this as a **simple, season-keyed data file** (one editable list with in/out-of-season + "available now" states) rendered as a grid — no CMS, just an obvious file to edit. Also: how-the-hens-live, the estate story, location/visit + opening hours, contact CTA.
2. **Subpage — Eier & Hühner** (`/eier`) — the main business line in depth: mobile-coop husbandry, daily freshness, pasta-from-own-eggs, why-buy-here, with an editable **prices/packaging** slot (not yet published).
3. **Subpage — Saisonales** (`/saisonales`) — seasonal products **organised by season** so the owner can simply add more over time:
   - **Frühling:** Blumen (Selbstpflücke)
   - **Sommer:** Blumen, Zuckermais
   - **Herbst:** Zuckermais, Kürbisse
   - **Winter:** — (empty placeholder; nothing yet)

   The categorisation is intentionally simple now (few products) but should be a scalable, data-driven pattern — adding a product = adding one entry under a season.

### SEO / GEO requirements (first-class, not optional)
The owner's stated priority is to **rank #1 for buying eggs in Hamburg**. Treat local SEO/GEO as a core build requirement:
- **Real per-page Metadata** (title/description/OG), eggs- and Hamburg-led.
- **schema.org structured data:** `LocalBusiness` / `Farm` + `Product` (eggs) + `OpeningHoursSpecification` + `PostalAddress`, using the **real NAP** below.
- **Geo targeting (honest):** the farm's address is Ahrensburg, but it sits on Hamburg's edge — target **Hamburg** (Rahlstedt, Volksdorf, Walddörfer, Wandsbek), **Ahrensburg**, and **Kreis Stormarn**. Frame as "vor den Toren Hamburgs" / "im Hamburger Osten & Umland." Never fake a Hamburg postal address — keep NAP consistent.
- **Keyword clusters:** *Eier kaufen Hamburg*, *frische Eier Hamburg*, *Freilandeier / Eier vom Hof*, *Hofladen Hamburg Osten / Ahrensburg*, *Eier Stormarn*, *Hühnermobil Eier*; seasonal: *Kürbisse Hamburg*, *Blumen selber pflücken Hamburg*, *Zuckermais Hofladen*.
- **Google Maps embed** + prominent **Anfahrt**, opening-hours block, descriptive **alt text** on all imagery, clean semantic headings, fast build. **German only** (no i18n).

### Location & contact (NAP — use exactly)
- **Name:** Gut Stellmoor
- **Address:** Gut Stellmoor 1, 22926 Ahrensburg (Stellmoor, Kreis Stormarn — northeastern edge of Hamburg)
- **Phone:** 0151 54 66 99 53
- **Email:** kontakt@gut-stellmoor.de
- **Hours:** täglich 7:00–20:00 (Verkauf ab Hof, Selbstbedienung)
- **Instagram:** @gutstellmoor — https://www.instagram.com/gutstellmoor/
- **Impressum:** Johannes Haake (publisher/editor); USt-IdNr. *beantragt* (pending).

### Voice
Warm, rooted, confident and honest — a proud regional Hofladen that happens to carry a century of estate heritage. German, informal **"du"** (the existing site uses "du"), but elevated and self-assured to match the premium #1 positioning. Avoid corporate stiffness; avoid cutesy farm clichés.

### Design direction (NEW — per owner's explicit request)
The previous Squarespace site is being **replaced, not cloned** — the owner asked for a fresh look built around the goal. (For the record, the old theme was a thin default: muted sage `#818B7E` + cream `#EAE6E1`, Cormorant Garamond headings + Adobe *Adelle Sans* body. Kept here only as provenance; not used.) The new identity, **"Eggshell & Yolk,"** makes the premium-natural instinct intentional and ownable for *the Hamburg egg estate*:
- **Palette:** warm **eggshell** background + **cream** surfaces (the product itself); a deep **estate green** primary (free-range fields, nature, heritage, trust); a warm **yolk-gold** accent (eggs, energy — the standout colour for CTAs, "available now" and seasonal badges); warm **charcoal** type. Appetising, premium, regional.
- **Type:** **Fraunces** (warm old-style display serif) for headings — heritage + editorial premium + foodie warmth; **Hanken Grotesk** (clean humanist sans) for body, UI and long-form SEO copy. Both load cleanly from Google Fonts via `next/font` (no Adobe kit needed).
- **Feel:** editorial restraint (Linear / Stripe-tier) applied to a warm farm brand — generous space, a big serif egg-hero, soft warm shadows, gentle radii, one signature interaction.

### Notable / couldn't determine (flags for `/create`)
- **No image logo** on the old site — it used a text wordmark only. → `logo` URLs are `null`; build a **typographic wordmark** ("Gut Stellmoor" in Fraunces), optionally with a small egg/leaf mark.
- **Egg prices & packaging** are not published → leave editable slots, don't invent figures.
- **Avian-flu Stallpflicht** status is time-sensitive → keep that one line trivially editable.
- The owner will **supply real photography**; until then use tasteful placeholders + the fal.ai brand showcase. All palette/typography hexes below are the **new** brand direction (intentionally designed for the goal), not values observed on the old site.

## Design Tokens
```json
{
  "color": {
    "primary": "#2F4733",
    "secondary": "#1C2A21",
    "accent": "#E3A23A",
    "background": "#FAF6EE",
    "surface": "#F2EADB",
    "text": "#211E18",
    "muted": "#766E60",
    "border": "#E4DAC8",
    "palette": ["#FAF6EE", "#211E18", "#2F4733", "#F2EADB", "#E3A23A", "#1C2A21", "#E4DAC8", "#766E60"]
  },
  "typography": {
    "heading": {
      "family": "Fraunces",
      "fallback": "Georgia, 'Times New Roman', serif",
      "source": "google",
      "weights": [400, 500, 600, 700]
    },
    "body": {
      "family": "Hanken Grotesk",
      "fallback": "system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
      "source": "google",
      "weights": [400, 500, 600, 700]
    },
    "scale": {
      "base": "1.125rem",
      "ratio": 1.2,
      "lineHeight": { "heading": 1.08, "body": 1.7 },
      "letterSpacing": { "heading": "-0.01em", "body": "0em", "eyebrow": "0.14em" }
    }
  },
  "radius": {
    "sm": "6px",
    "base": "10px",
    "lg": "16px",
    "xl": "24px",
    "full": "999px"
  },
  "spacing": {
    "base": "4px",
    "scale": [0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
    "section": "clamp(4rem, 9vw, 8rem)"
  },
  "shadow": {
    "sm": "0 1px 2px rgba(33, 30, 24, 0.06)",
    "base": "0 4px 16px rgba(33, 30, 24, 0.08)",
    "lg": "0 16px 40px rgba(33, 30, 24, 0.10)"
  },
  "logo": {
    "primary": null,
    "mark": null,
    "wordmark": null,
    "onDark": null
  },
  "imagery": {
    "style": "Warm, natural editorial farm photography — golden-hour fields, free-range hens on green pasture, close-ups of fresh eggs in hand and in cartons, baskets of seasonal produce (sweetcorn, pumpkins, cut flowers), and the historic estate. Shallow depth of field, soft natural light, honest and un-staged.",
    "mood": "warm, trustworthy, regional, sunlit, premium-but-down-to-earth",
    "doNotUse": ["cold or blue color grading", "sterile studio stock", "cartoon or clip-art illustration", "industrial or caged-poultry imagery", "crowded or distressed animals", "neon or oversaturated colors", "heavy Instagram filters", "text or logos baked into images"]
  },
  "illustration": {
    "name": "Hofmalerei",
    "style": "Loose impressionist oil / palette-knife painting — visible brushstrokes and thick paint texture, golden-hour light, painterly and atmospheric; North-German farm motifs (the green Hühnermobil and free-range hens, the historic estate, sweetcorn and cut-flower fields).",
    "use": "A signature accent layer that sits beside the photography, never replacing it — the 1925 estate (heritage), the full-bleed farm band, the seasonal field, and a painted hen vignette in the Hühnermobil story. Product / egg shots stay photographic so freshness reads as real.",
    "palette": ["#2F4733", "#E3A23A", "#FAF6EE", "#211E18"],
    "mood": "warm, rooted, nostalgic, sunlit",
    "model": "fal-ai/nano-banana-2",
    "doNotUse": ["text, words, letters or numbers", "logos or watermarks", "photographic realism", "cold or blue color grading", "neon or oversaturated colors", "cartoon or clip-art style"]
  },
  "voice": {
    "tone": ["warm", "rooted", "confident", "honest", "regional-proud", "quietly premium"],
    "formality": "informal — German \"du\", friendly Hofladen warmth with confident, self-assured phrasing"
  }
}
```
