# CLAUDE.md — MATCHA TIMES Website

**Last updated:** August 25, 2026

## Project Overview

**MATCHA TIMES** is a static, dependency-free website for an authentic Japanese matcha beverage brand. The site features product information, locations, franchise opportunities, and brand storytelling with a focus on accessibility and smooth, intentional motion design.

**Live URL:** https://hrkfreelance-droid.github.io/matcha-times-website/en/index.html

### Key Principles
- **Zero dependencies**: Vanilla JavaScript, no build tools or npm required to run the site
- **Static-first**: All output is plain HTML served directly; no server runtime needed
- **Accessible**: WCAG 2.1 compliant with skip links, ARIA labels, keyboard navigation, and `prefers-reduced-motion` support
- **Intentional motion**: CSS animations and transitions tied to meaningful interactions
- **Brand-forward**: Two-font system (Fraunces for display, Inter for body) with carefully curated design tokens

---

## Repository Structure

```
/                          Repository root
├── en/                     ⭐ MAIN DEPLOYMENT (6 static HTML pages)
│   ├── index.html          Home page
│   ├── menu.html           Signature menu & product catalog
│   ├── story.html          Brand story & ethos
│   ├── locations.html      Store locations (map + directory)
│   ├── fc.html             Franchise information
│   ├── contacts.html       Contact & press inquiries
│   └── (legacy redirects)  about.html → story.html, gallery.html → story.html#photo-story
│
├── css/                    ⭐ SHARED STYLESHEET MODULES
│   ├── tokens.css          Design tokens (colors, spacing, typography, shadows)
│   ├── base.css            HTML & body resets, typography defaults
│   ├── components.css      Reusable UI patterns (buttons, nav, forms, etc.)
│   ├── motion.css          Animation keyframes & transitions
│   └── pages.css           Page-specific & layout rules
│
├── js/                     ⭐ VANILLA JAVASCRIPT (NO DEPENDENCIES)
│   ├── main.js             Shared behavior: nav toggle, header scroll shadow, forms, lightbox
│   └── motion.js           Scroll reveals, intersection observers, parallax-style effects
│
├── assets/
│   ├── images/live/        Product & lifestyle photography (see IMAGE_SOURCES.md)
│   └── img/brand/          Logo & emblem assets (SVG-compatible PNGs)
│
├── v3/                     V3 REDESIGN IN PROGRESS (separate preview branch)
│   └── (mirror of /en/, /css/, /js/ structure with v3-specific changes)
│
├── v4/                     V4 PREVIEW (experimental, kept for reference)
│   └── (experimental redesign with additional data files)
│
├── build.py                ⭐ PYTHON BUILD SCRIPT
│   └── Assembles en/*.html from pages_content.py template
│
├── pages_content.py        ⭐ SOURCE OF TRUTH FOR PAGE CONTENT
│   └── Defines body content for each page (imported by build.py)
│
├── README.md               Project overview for end users
├── HANDOFF.md              Context handoff from previous session (V3 work details)
├── FACT_CHECK_REQUIRED.md  Business facts needing human verification before launch
├── IMAGE_SOURCES.md        Photo provenance & sourcing notes
└── OPEN_SOURCE_REFERENCES.md   Design patterns consulted (no code copied)
```

---

## Development Workflow

### Quick Start

1. **Clone & preview locally:**
   ```bash
   git clone https://github.com/hrkfreelance-droid/matcha-times-website.git
   cd matcha-times-website
   python3 -m http.server 8000
   # Open http://localhost:8000/en/index.html
   ```

2. **Editing page content:**
   - Edit `pages_content.py` (all page copy, product descriptions, layout markup lives here)
   - Run `python3 build.py` to regenerate `/en/*.html`
   - Refresh browser to see changes

3. **Editing styles:**
   - Modify CSS files in `/css/`
   - Changes are live immediately (no build step)
   - Changes to `/en/*.html` are also live

4. **Commit & push:**
   - Keep `pages_content.py` and `/css/` and `/js/` in sync with `/en/` output
   - Only commit to the designated branch (e.g., `claude/claude-md-docs-7bhkdv`)
   - `/en/` is generated from the build script; regenerate before committing

### Architecture

#### Content Generation (Python)

**`build.py`** stitches together:
- Shared `<head>` (meta, fonts, stylesheets, OG tags)
- Shared `<header>` (nav, brand mark, mobile menu)
- Page-specific `<body>` content from `pages_content.py`
- Shared `<footer>` (links, company info)

**`pages_content.py`** defines:
- `PAGES` dict: `{slug: (title, description, body_html)}`
- Helper function `line(text)` → wraps text in `.line-reveal` span for staggered animation
- Image path constants (`IMG`, `LOCAL`, `BR`)
- All six page bodies as f-strings with embedded markup

**Key build function:**
```python
def page(active, title, description, body):
    return head(title, description, active) + "<body>\n" + header(active) + ...
```

Output files are UTF-8 encoded, written to `/en/*.html`.

#### CSS Architecture (Layered, No Preprocessor)

1. **`tokens.css`** (semantic variables)
   - Color palette: `--mt-ink`, `--mt-paper`, `--mt-matcha-*`, `--mt-clay`, `--mt-berry`, `--mt-yuzu`
   - Spacing scale: `--space-1` through `--space-5+`
   - Typography: `--font-display`, `--font-body`
   - Shadows & lines: `--mt-shadow`, `--mt-line`, `--mt-line-strong`

2. **`base.css`** (resets & defaults)
   - HTML/body resets, box-sizing inheritance
   - Typography hierarchy (H1–H6, body text, `.eyebrow`, `.lede`)
   - Link & button baseline styles

3. **`components.css`** (reusable patterns)
   - `.btn` classes (primary, ghost, sizes)
   - Navigation (mobile drawer, header scrim)
   - Cards, forms, lightbox container
   - Theme toggle (icon-only for desktop, text for mobile)

4. **`motion.css`** (animations & transitions)
   - `.line-reveal` (staggered text animations)
   - `.fade-in`, `.slide-up`, `.scale-in` keyframes
   - Scroll-triggered reveals via `.reveal` class
   - Parallax & pinning with `data-pin` attribute

5. **`pages.css`** (page-specific & layout)
   - Hero section layout & sizing
   - Manifesto grid, card grids, horizontal scroll
   - Location map & directory styling
   - Form layouts (contact, franchise inquiry)

#### JavaScript (Vanilla, No Dependencies)

**`main.js`** handles:
- **Sticky header shadow**: `data-scrolled` attribute reflects scroll depth
- **Mobile navigation**: Toggle drawer with `.nav-toggle`, close on link click or ESC
- **Lightbox**: Click `.lightbox-trigger` to open, ESC/click background to close, arrow keys or swipe to navigate
- **Forms**: Smooth submission, validation feedback
- **Magnetic buttons**: Subtle hover attraction effect (if cursor-tracking is enabled)
- **Motion preferences**: Respects `prefers-reduced-motion` globally

**`motion.js`** handles:
- **Scroll reveals**: Elements with `.reveal` fade in as they enter viewport
- **Intersection observers**: Track visibility for triggering animations
- **Parallax effects**: Images with `data-parallax` move at reduced speed on scroll
- **Staggered animations**: `.line-reveal` children animate in sequence

Both files are vanilla ES6, no external libraries. All event listeners use `{ passive: true }` where appropriate for scroll performance.

---

## Design System

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--mt-ink` | #042615 | Primary text, brand dark green |
| `--mt-paper` | #faf6ec | Default page background |
| `--mt-cream` | #fffdf7 | Light content backgrounds |
| `--mt-white` | #ffffff | Maximally light, accents |
| `--mt-matcha-500` | #5b8a3a | Matcha-specific accent |
| `--mt-clay` | #c46a35 | Taiyaki, hojicha warmth |
| `--mt-berry` | #a3313a | Strawberry, fruit tea accents |
| `--mt-yuzu` | #d9a441 | Gold hairlines, subtle warmth |

### Typography

- **Display font:** Fraunces (serif, geometric), weights 400–600, optical sizes 9–144
- **Body font:** Inter (sans-serif), weights 400–700
- **Fallback stack:** `-apple-system, BlinkMacSystemFont, "Hiragino Sans"` for CJK support

### Spacing Scale

- `--space-1`: 0.5rem (8px)
- `--space-2`: 1rem (16px)
- `--space-3`: 1.75rem (28px)
- `--space-4`: 2.75rem (44px)
- `--space-5`: 4.5rem (72px)
- Larger gaps use `clamp()` for responsive scaling

### Motion Principles

- **Reduced motion:** All animations disabled when `prefers-reduced-motion: reduce`
- **Easing:** Standard `ease-in-out` for most transitions; `cubic-bezier()` for custom curves
- **Duration:** 300–600ms for UI transitions, 800ms+ for scroll reveals
- **Parallax:** Scroll-linked, not frame-based (performance over smoothness)

---

## Key Pages & Features

### Home (`index.html`)

- **Hero section**: Full-height with background image, headline, CTA buttons
- **Manifesto**: Three numbered value propositions
- **Pinning section**: "One leaf, chosen by region" with sticky cup image
- **Signature menu**: Horizontal scroll carousel of 3–4 products
- **CTAs**: "View full menu", "Find a store" buttons

Content edited in `pages_content.py` under `home_body`.

### Menu (`menu.html`)

- Comprehensive product grid (matcha drinks, taiyaki, soft serve, gifts)
- Product cards with images, names, descriptions, and price ranges
- Flavor lineup grid (10+ varieties)
- Responsive: 3 cols desktop, 2 cols tablet, 1 col mobile

### Story (`story.html`)

- Brand origin & ethos narrative
- "How we source" section (origin story)
- Photo story / gallery section with lightbox
- Community & values emphasis

### Locations (`locations.html`)

- **Interactive map**: Leaflet.js 1.9.4 + OpenStreetMap (local, no API key)
- **Directory**: Filterable store listing by country
- **Sync**: Map + directory stay in sync (filter by country, click map marker, etc.)
- **Data source**: `v4/data/locations.js` or hardcoded in page content

### Franchise (`fc.html`)

- Franchise opportunity pitch
- Benefits list, requirements, contact CTA
- Inquiry form (front-end form, no backend integration)

### Contact (`contacts.html`)

- Contact form (name, email, message, subject)
- Media & press inquiries section
- Business partnership opportunities
- Social links (Instagram, etc.)

---

## Content & Data Management

### Editing Page Copy

1. Open `pages_content.py`
2. Find the page's content variable (e.g., `home_body`, `menu_body`)
3. Edit the markup directly (HTML embedded in Python f-strings)
4. Run `python3 build.py`
5. Commit both `pages_content.py` and the regenerated `/en/*.html` files

### Key Considerations

- **Image paths**: All images use relative paths from `/en/` (e.g., `../assets/images/...`)
- **Links**: Internal links omit domain (e.g., `href="menu.html"`)
- **Classes & IDs**: Match CSS class names exactly; no typos or variant spellings
- **Accessibility**: Always include `alt` text on images, use semantic HTML (`<section>`, `<article>`, `<button>` vs `<div class="btn">`)
- **Whitespace**: Python f-strings allow multiline markup; use indentation for readability

### Adding New Pages

1. Define page body in `pages_content.py`: `new_page_body = f"..."`
2. Add entry to `PAGES` dict: `"newpage.html": ("Title", "Description", new_page_body)`
3. Optionally add nav link to `NAV` tuple in `build.py` (and both files update in header/footer)
4. Run `python3 build.py`
5. Commit

### Image Management

- **Product photos**: Placed in `/assets/images/live/` (see `IMAGE_SOURCES.md` for provenance)
- **Brand assets**: `/assets/img/brand/` (emblem, wordmark, logo variants)
- **Optimization**: Use `.webp` with `.jpg`/`.png` fallbacks where needed; lazy-load below the fold
- **Licensing**: All images sourced from production site or vendor; AI-generated concepts explicitly noted

See **IMAGE_SOURCES.md** for detailed provenance of every photo.

---

## Deployment

### GitHub Pages (Production)

- **Branch:** `main`
- **Root:** Repository root (files in `/en/` are served at `/matcha-times-website/en/`)
- **Custom domain:** Supported (point CNAME to GitHub Pages)
- **Build step:** None (HTML is pre-generated and committed)

### Local Testing

```bash
python3 -m http.server 8000
# Visit http://localhost:8000/en/index.html
```

### Staging / Preview Versions

- **V3 redesign:** Branch `redesign-v3`, directory `/v3/`, preview at `/v3/en/`
- **V4 experimental:** Directory `/v4/`, no dedicated branch (reference only)

### Pre-launch Checklist

Before deploying to production:
1. Review `FACT_CHECK_REQUIRED.md` (business facts, store info, pricing)
2. Check `IMAGE_SOURCES.md` (all photos sourced and licensed)
3. Test all pages on desktop, tablet, mobile (Chrome, Safari, Firefox)
4. Verify no broken links (`python3 -m http.server`, manual crawl)
5. Run Lighthouse audit (aim for 90+ on all categories)
6. Test with screen reader (VoiceOver / NVDA)
7. Confirm keyboard navigation (tab, enter, escape, arrow keys)

---

## Common Tasks for AI Assistants

### Updating Content

**Task:** Add a new product to the menu.

1. Open `pages_content.py`
2. Locate `menu_body` variable
3. Find the product grid/cards section
4. Add new `<div class="product-card">` with image, name, description
5. Save `pages_content.py`
6. Run `python3 build.py`
7. Verify in browser at `http://localhost:8000/en/menu.html`
8. Commit both files

### Styling Changes

**Task:** Adjust hero section height for mobile.

1. Open `css/pages.css`
2. Find `.hero` or `section.hero` rule
3. Modify `height`, `min-height`, or add responsive `@media` query
4. Refresh browser (no build needed)
5. Test on actual mobile device or browser dev tools
6. Commit `css/pages.css`

### Adding a New Animation

**Task:** Add fade-in animation to a section.

1. Define keyframe in `css/motion.css`: `@keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }`
2. Add class in `css/components.css` or `css/pages.css`: `.fade-in { animation: fadeIn 0.8s ease-out; }`
3. Apply class to HTML element in `pages_content.py`: `<section class="fade-in">`
4. Run `python3 build.py`
5. Test in browser

### Fixing a Broken Link

**Task:** A menu link points to a nonexistent page.

1. Open `pages_content.py`
2. Search for the broken link (e.g., `href="nonexistent.html"`)
3. Correct to valid page slug (e.g., `href="menu.html"`)
4. Run `python3 build.py`
5. Test in browser
6. Commit

### Responsive Design Adjustments

**Task:** Make the product grid 3 columns on desktop, 2 on tablet, 1 on mobile.

1. Open `css/pages.css`
2. Find the grid container (e.g., `.product-grid`)
3. Add/modify CSS Grid rules:
   ```css
   .product-grid {
     display: grid;
     gap: var(--space-3);
     grid-template-columns: repeat(3, 1fr);
   }
   @media (max-width: 1024px) {
     .product-grid {
       grid-template-columns: repeat(2, 1fr);
     }
   }
   @media (max-width: 640px) {
     .product-grid {
       grid-template-columns: 1fr;
     }
   }
   ```
4. Test with browser resize and real devices
5. Commit

---

## Testing & QA

### Manual Testing Checklist

- [ ] All 6 pages load without errors (browser console clean)
- [ ] Navigation menu works on desktop & mobile
- [ ] Links (internal & external) are correct
- [ ] Images load and display correctly
- [ ] Forms submit cleanly (if backend hooked up)
- [ ] Animations respect `prefers-reduced-motion`
- [ ] No horizontal scroll on any viewport size
- [ ] Text is readable at all zoom levels (100–200%)
- [ ] Touch targets are at least 44×44px on mobile
- [ ] Color contrast meets WCAG AA (4.5:1 for text)

### Browser & Device Testing

- **Desktop:** Chrome, Safari, Firefox (latest)
- **Mobile:** iOS Safari, Chrome Android
- **Tablets:** iPad, Android tablet
- **Accessibility tools:** Axe DevTools, Lighthouse, WAVE, VoiceOver

### Performance

- **Lighthouse score:** Aim for 90+ on Performance, Accessibility, Best Practices, SEO
- **Page load:** < 3s on 4G
- **Images:** Optimize with .webp, lazy-load below fold
- **Script size:** Both `main.js` and `motion.js` should total < 20KB minified

---

## Technical Constraints & Assumptions

### No External Dependencies
- No npm packages, no build tools (webpack, babel, etc.)
- Vanilla JavaScript only
- CSS Grid & Flexbox for layout (no framework)
- Fonts loaded from Google Fonts CDN

### Browser Support
- Modern browsers (ES6+, CSS Grid, Flexbox, Intersection Observer)
- IE11 not supported
- Target: Chrome 90+, Safari 14+, Firefox 88+, Edge 90+

### Accessibility Standards
- WCAG 2.1 Level AA compliance
- Keyboard navigation (tab, enter, escape, arrows)
- Screen reader support (semantic HTML, ARIA labels)
- Motion preferences respected

### SEO Considerations
- Canonical URLs set in `<head>` for each page
- Open Graph meta tags for social sharing
- Structured data (schema.org) can be added if needed
- Alt text on all images

---

## Git Workflow & Branches

### Current Development Branch
- **`claude/claude-md-docs-7bhkdv`** — active Claude Code session
  - Use this branch for new features, fixes, or documentation updates
  - Keep changes isolated to this branch until ready to merge

### Other Branches
- **`main`** — production (GitHub Pages)
  - Only merge stable, tested changes here
  - All `/en/*.html` must be up-to-date with `pages_content.py` before merging

- **`redesign-v3`** — V3 redesign work (separate, not merged to main yet)
  - Changes isolated to `/v3/` directory only
  - See `HANDOFF.md` for context on V3 work

### Commit Message Conventions

Use clear, descriptive messages:
- `Add new product to menu: Yuzu Latte`
- `Fix: hero image alignment on mobile`
- `Refactor: simplify card component CSS`
- `Docs: update CLAUDE.md with deployment process`
- `Build: regenerate en/*.html from pages_content.py`

### Before Pushing

1. Run `python3 build.py` to ensure `/en/` is current
2. Test pages locally in browser
3. Commit both source (`pages_content.py`, `/css/`, `/js/`) and generated (`/en/*.html`) files
4. Push to your designated branch (do not push to `main` without approval)

---

## Documentation Files

### In This Repository

- **README.md** — Quick overview for end users
- **CLAUDE.md** (this file) — AI assistant guide
- **HANDOFF.md** — Context from previous session (V3 work status)
- **FACT_CHECK_REQUIRED.md** — Business facts needing verification before launch
- **IMAGE_SOURCES.md** — Photo provenance, licensing, sourcing notes
- **OPEN_SOURCE_REFERENCES.md** — Design patterns & resources consulted

### External Links

- **Live site:** https://hrkfreelance-droid.github.io/matcha-times-website/en/index.html
- **V3 preview:** https://hrkfreelance-droid.github.io/matcha-times-website/v3/en/index.html
- **GitHub repo:** https://github.com/hrkfreelance-droid/matcha-times-website

---

## Troubleshooting

### Build script fails

- **Error:** `ModuleNotFoundError: No module named 'pages_content'`
  - Ensure you're in the repository root before running `python3 build.py`

- **Error:** `FileNotFoundError: [Errno 2] No such file or directory: 'en'`
  - The script creates `/en/` if missing; if the error persists, check file permissions

### Page renders incorrectly

- Check browser console for JavaScript errors
- Verify CSS file paths in `<head>` (should be `../css/tokens.css`, etc. from `/en/`)
- Confirm image paths are relative (e.g., `../assets/images/...`)
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)

### Styles not updating

- CSS changes are live in `/css/`, no build needed
- If editing generated HTML, regenerate with `python3 build.py`
- Clear browser cache

### Navigation not working on mobile

- Verify `main.js` is loading (browser console)
- Check that `.nav-toggle` and `.nav-primary` elements exist in header
- Confirm `data-open` attributes are set on nav elements

---

## Contact & Support

For questions about this guide or the project:
- Check `HANDOFF.md` for context from previous work sessions
- Review `README.md` for end-user documentation
- Refer to individual documentation files (`IMAGE_SOURCES.md`, `FACT_CHECK_REQUIRED.md`, etc.)
- Inspect the source: `pages_content.py`, `/css/`, `/js/` are the source of truth

---

**Version:** 1.0  
**Author:** Claude Code  
**Created:** August 25, 2026
