# MATCHA TIMES v3 — Phase 1 Notes

## Reference research (course correction, applied before finishing Home/Franchise)

Per an explicit client course correction mid-build, the design was anchored to
three named, real, currently-live sites instead of being designed from first
principles. Concrete things borrowed from each (structure/rhythm only — no
code or assets copied):

- **MAIN REFERENCE — Assembly Specialty Coffee** (assemblycoffee.co; Awwwards
  Honorable Mention, Oct 20 2025, designer Alicia Blázquez). Borrowed: the
  near-black + warm off-white palette discipline (their `#1A1A1A` / `#F5F6F1`
  confirmed the same weight relationship MATCHA TIMES already has in
  `--ink #042615` / `--paper #faf7f0`), the "big background images +
  storytelling" section discipline, and — most directly — the horizontal
  scrolling product carousel pattern used for the "Signature menu" section on
  the Home page (named product + short story line per card, not a grid).
- **SECONDARY REFERENCE — Aesop** (aesop.com). Borrowed: the restrained
  top-left wordmark + icon-only nav discipline (kept our nav text-based but
  simplified it to match this level of restraint), and specifically the
  full-bleed image + minimal bottom-left caption card pattern — implemented
  as the new `.editorial-band` section on the Home page (small eyebrow + one
  short line, no heavy text block over the photo).
- **MOTION / GALLERY REFERENCE — Ace Hotel** (acehotel.com). Borrowed: the
  full-bleed hero with a bottom-center scroll affordance, and the general
  full-bleed-section-by-section scroll rhythm. The hero's scroll indicator
  was rebuilt from scratch as a bouncing circular chevron (Ace-style) to
  replace an earlier "Scroll" + filling-line indicator that turned out to be
  an unconscious near-copy of V2's own `.hero-scroll-cue` implementation
  (same class shape, same fill-animation idea) — see "What changed vs V2"
  below.

Sources consulted: Awwwards Honorable Mention pages for Assembly Specialty
Coffee and Coffee Address; aesop.com; acehotel.com (live browsing, screenshots
taken during the session).

## Typography

Reversed the initial Zen Old Mincho + Zen Kaku Gothic New decision. This is
an English-only global-lifestyle site, not a JP-market page, so a
Japanese-designed pairing read as "trying to look Japanese" rather than as a
confident global food/lifestyle brand — especially next to the Assembly
reference.

Candidates compared:
1. **Fraunces (display) + Inter (body/UI)** — Fraunces is a variable serif
   with real ink-trap character (not a thin luxury serif), reads editorial
   and warm; Inter is a clean, highly legible contemporary grotesk. Closest
   match to Assembly's confident-but-clean tone. **Selected.**
2. Instrument Serif + General Sans — Instrument Serif is elegant but
   thinner/more delicate than we wanted for headline weight at hero scale;
   risked reading closer to a "luxury skincare" brand than a matcha lifestyle
   brand.
3. Newsreader + Work Sans — both solid, but Newsreader reads more like an
   editorial/publishing serif (blog/magazine) than a product/brand voice;
   less at home in a hero headline.

Final pick: **Fraunces + Inter**, loaded via Google Fonts
(`family=Fraunces:opsz,wght@9..144,400;500;600` for variable optical size,
`family=Inter:wght@400;500;600;700`).

## Color

Brand green `--ink: #042615` and off-white `--paper: #faf7f0` are unchanged
from the original brief (this decision was not part of the course
correction) — sourced from `css/tokens.css` on `main` (V2), which was itself
derived from the brand's own `.ai` file. No accent colors added.

## What changed vs V2 (deliberate, not inherited)

While double-checking against V2's actual CSS/HTML after the course
correction flagged this risk, one real instance of unconscious inheritance
was found and fixed: the hero's scroll-cue markup (`<span>Scroll</span>` +
an animated filling vertical line, class `.hero-scroll-cue .line`) matched
V2's own `css/pages.css` implementation almost structurally 1:1 — likely
absorbed from reading `pages_content.py`'s literal HTML output during
research, even though only its *copy* was meant to be reused. Fixed by:
- Dropping the "More familiar, more fun" eyebrow line above the H1 (not
  brief-mandated copy; was also carried over from V2's exact hero pattern).
- Replacing the line-fill scroll cue with a new `.scroll-indicator`: a
  bouncing circular chevron, bottom-center, styled after Ace Hotel's hero
  affordance, with its own distinct CSS/markup.
Nav, footer, and section-band structure were built independently from the
written brief (not by looking at V2's actual header/footer HTML), and were
spot-checked against V2's `.site-header` / `.nav-primary` class shapes after
the fact — found to be different enough in composition (icon-minimal mobile
drawer vs V2's inline toggle list; different breakpoint behavior) to leave
as-is.

## Files created (all under `v3/`)

```
v3/en/index.html
v3/en/franchise.html
v3/css/tokens.css
v3/css/base.css
v3/css/components.css
v3/css/motion.css
v3/js/main.js
v3/sitemap.xml
v3/robots.txt
v3/NOTES.md
v3/assets/img/brand/{emblem-dark,emblem-white,wordmark-dark,wordmark-white}.png
v3/assets/images/{live,store,product,team,gallery}/*.jpg   (copied from repo root assets/)
v3/assets/franchise/photo-library/*.jpg                    (copied from Codex photo-library-thumb)
v3/assets/franchise/pdf/matcha-times-master-franchise-20-benefits.pdf
v3/assets/store-concepts/concept-01.jpg … concept-08.jpg   (copied from Codex store-concepts-thumb)
```

Nothing in the repo root (`en/`, `css/`, `js/`, `assets/`, `index.html`) was
touched — V2 remains exactly as it was, still deployed from `main`.

## Images: real photography vs. concept renderings

**Real, unposed photography** — used throughout Home and Franchise "Store
Examples" with no disclaimer, per policy:
- `v3/assets/images/{live,store,product,team,gallery}/` — copied from the
  repo root's pre-vetted `assets/images/` (V2's own vetted photography).
- `v3/assets/franchise/photo-library/` — copied from the Codex
  `photo-library-thumb` folder (real, unposed iPhone photos from franchise
  documentation).

**Important note on file-to-content mismatches found in the source assets:**
several files in the repo root's `assets/images/live/` and
`assets/images/gallery/` folders, and in the Codex photo-library, had
filenames that did **not** match their actual visual content (e.g. a file
named `two-cups-taiyaki-topper.jpg` actually shows a crowd at a kiosk
counter; `mango-matcha-graphic.jpg` actually shows a beach-mango marketing
graphic; `storefront-glass-signage.jpg` actually shows a taiyaki close-up).
Every image actually used on the site was verified by opening the file
itself (not trusting the filename) and captioned/alt-texted to match its
real visual content. This took multiple correction passes during the build
— an initial batch-verification pass mis-attributed several images because
multiple `Read` results returned in one message were matched to the wrong
invocation; all placements were re-verified one file at a time before
finalizing.

**Excluded entirely (not copied into `v3/`, or deleted after being copied
and found risky):** a small number of real photos — two billboard shots, one
storefront/standee shot, one staff-training shot, one customer-selfie shot,
and three additional photo-library shots — visually show a "HăoChi" /
"Falcon Downtown, Fazaia" co-branded storefront and billboard that appears to
be in Pakistan (a market never confirmed as active or planned in any
approved source). Per the brief's rule to use only the safe overlap
("Cambodia and Thailand today, expanding across Asia") and never surface an
unconfirmed market, none of these images were used, and the ones initially
copied by mistake were deleted from `v3/assets/` once identified.

**Concept renderings** — the 45 AI-generated images in the Codex
`store-concepts` / `store-concepts-thumb` folders are explicitly approved
per updated client instruction. 8 were selected and copied to
`v3/assets/store-concepts/concept-01.jpg` … `concept-08.jpg`, used **only**
in Franchise → Visual Resources → **Store Concepts**, a subsection clearly
separate from Photo Library. Every tile carries a visible "Concept
Rendering" badge, descriptive alt text that states "Not a real store," and
the section intro plus a closing note both state explicitly that these are
AI-generated design studies, not photographs of a built location. The
Photo Library / Store Examples section carries no such disclaimer because
it is entirely real photography.

## Conflicting facts — deliberately phrased neutrally

- **Matcha sourcing.** Sources conflict across Hamachaen (150yr single
  supplier), Uji/Shizuoka/Nishio three regions, "partnered Japanese tea
  farms," "established Japanese matcha producers," and "five renowned tea
  estates" (this last one appears verbatim on a store wall in one of the real
  franchise photos used in the Store Examples gallery, `IMG_0057.jpg`/
  `team-group-indoor.jpg`). All *our own* copy (Home hero, brand pillars,
  "The matcha" section, Franchise "Why MATCHA TIMES") uses only the neutral,
  defensible phrasing: "matcha selected from Japan's noted tea-growing
  regions." The one place a conflicting phrase appears is inside the 20
  Benefits copy (Benefit 03: "established Japanese matcha producers") —
  per the brief's explicit instruction to reuse that copy verbatim without
  rewriting its substance, it was kept as-is there, restyled but not
  reworded, while everywhere else on the site uses the neutral phrasing.
- **Countries of operation.** V2's copy says Cambodia + Thailand active,
  with Japan/Philippines/Vietnam/Middle East "planned"; the FC widget's
  country list separately says Cambodia + Thailand active with
  Indonesia + Pakistan "coming soon." Neither list is used. The site uses
  only the safe overlap everywhere: "Cambodia and Thailand today, expanding
  across Asia" (Home hero, Home locations teaser, Home footer, Franchise
  "Global expansion"). No country beyond Cambodia and Thailand is named as
  confirmed or planned anywhere on the site. "Global Expansion" on the
  Franchise page is phrased directionally ("new territories are opened
  deliberately, market by market, as the right partners come forward"), not
  as a list of named future countries. Benefit 15 of the reused-verbatim 20
  Benefits list ("Strong Potential for Expansion into Halal Markets ...
  Southeast Asia and the Middle East") describes market *suitability*, not a
  claim of MATCHA TIMES operations there — kept verbatim per the
  reuse-the-FC-copy instruction, but it does not contradict the "no confirmed
  Middle East operations" rule since it makes no operational claim.
- **Franchise numbers/fees.** None exist in any source. No numbers, fees, or
  ROI figures appear anywhere on the site, including inside the 20 Benefits
  grid (kept at the category level: "multiple revenue streams," "competitive
  franchise conditions," "attractive profit margins" — no dollar figures or
  percentages).

## Accessibility & SEO

- Semantic headings throughout, skip-to-content link, visible focus rings
  (`:focus-visible`), alt text on every real image describing actual visible
  content (not generic labels).
- FC modal and lightbox: `Escape` closes both, focus is trapped inside the
  FC modal while open (`Tab`/`Shift+Tab` cycle), and focus returns to the
  trigger element on close. Both are announced via `aria-modal`/`aria-hidden`.
- `prefers-reduced-motion` respected: hero zoom, scroll reveals, and the
  scroll-indicator bounce are all disabled/instant when set.
- Per-page `<title>`, meta description, canonical, Open Graph tags, and
  Twitter card meta. `v3/sitemap.xml` and `v3/robots.txt` included.

## What was not completed in Phase 1 (out of scope, per brief)

- Locations detail pages, a full Business page beyond the footer link and
  Home teaser, a standalone Photo Library gallery page (only linked toward,
  via "Request access"), and a JP language version — all explicitly
  out-of-scope for Phase 1.
- No contact form was built on Home/Franchise (not required for Phase 1);
  the existing V2 contact form/backend at `en/contacts.html` was left
  completely untouched.
- The franchise inquiry path is mailto-only (`info@matcha-times.com`), per
  brief.

---

# v3 — Phase 2 (2026-08-23)

## What this pass added

**Locations** — a new page, `en/locations.html`, with a Leaflet +
OpenStreetMap map and a country/city/store directory. Leaflet 1.9.4 is
vendored into `js/vendor/leaflet` (BSD-2-Clause): no CDN, no API key, no
billing, and OSM is attributed as its tile policy requires. Everything
the map shows is reachable in the directory without touching the map.

**One data source.** `data/locations.js` holds every market and store.
The Locations map, the Franchise Global Footprint and the Home locations
claim all read from it, and every count on the site is computed from it
by `js/counts.js`. Adding a store means editing one file.
`LOCATION_SOURCES.md` records where each address and coordinate came
from — no coordinate on the map is estimated.

**MATCHA mode** — a second ground for the same palette, implemented as a
token swap in `tokens.css` (`:root[data-theme="matcha"]`). Not one
component rule is duplicated. Applied before first paint by an inline
snippet in each page head, persisted in `localStorage`, toggleable from
the header and from the mobile drawer. Contrast checked in both themes:
everything passes AA.

**How it works / What we serve** — the four choices printed on the
brand's own A5 menu, and the ten real flavour names. The cup is the
visual and changes as the steps advance; the ring positions were
measured off the product image rather than guessed.

**Hero** — five explicit layers, with the product's clear dome cut out
separately and laid back over the base image at measured coordinates.
Background chosen at random from five, all the same dimensions so the
choice cannot shift the layout.

## Rules this build follows

- **Nothing looks clickable and does nothing.** No `href="#"`, no empty
  href, no `javascript:void(0)`. Leaflet's own zoom controls ship as
  `<a href="#">` and are converted to real buttons in `map.js`.
- **Alt text is written from the image, not the filename.** The
  filenames in `assets/images/` are systematically shuffled —
  `staff-portrait-smiling.jpg` is a food truck, `tote-bags-product.jpg`
  is a close-up of a cup, `storefront-glass-signage.jpg` is a taiyaki.
  Every image on the site was opened and looked at.
- **Three things stay distinct**: the map is real presence, the Photo
  Library is real photography, Store Concepts are renderings. A
  rendering never stands in for a store.
- **Colours over photography use the scrim tokens**, which are fixed in
  both themes. Using `--ink`/`--paper` there would invert with the theme
  and stop being legible.

## Still open for the client

See `LOCATION_SOURCES.md` — four Pakistan listings resolve under the
HaoChi name (the two brands share those sites), and Cambodia and
Thailand publish no street numbers at all.
