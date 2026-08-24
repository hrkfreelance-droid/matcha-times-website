# MATCHA TIMES — Website

**Live preview:** https://hrkfreelance-droid.github.io/matcha-times-website/en/index.html

A static, dependency-free MATCHA TIMES website (English). No build step
is required to host it — the HTML in `/en/` is the deployable output.

## Structure

```
en/                 Deployable pages (Home, Menu, Story, Locations, Franchise, Contact)
en/about.html       Legacy URL → redirects to story.html
en/gallery.html     Legacy URL → redirects to story.html#photo-story
css/                tokens.css, base.css, components.css, motion.css, pages.css
js/                 main.js (nav, filters, lightbox, forms), motion.js (reveals, etc.)
assets/images/      Photography (see IMAGE_SOURCES.md for provenance)
assets/img/brand/   Logo assets, rasterized from the brand's own .ai file
build.py            One-time local script that assembles en/*.html from pages_content.py
pages_content.py    All page copy/markup, imported by build.py
```

## Editing content

Page copy and layout live in `pages_content.py`. After editing, rebuild
the static HTML:

```bash
python3 build.py
```

Then preview locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000/en/index.html
```

## Documentation

- [`FACT_CHECK_REQUIRED.md`](./FACT_CHECK_REQUIRED.md) — business facts that need human confirmation before launch (supplier story, store locations, JP version, etc.)
- [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md) — where every photo came from, and what was deliberately excluded (AI-generated concept art)
- [`OPEN_SOURCE_REFERENCES.md`](./OPEN_SOURCE_REFERENCES.md) — open-source patterns consulted while designing the motion system (no code copied)

## V4 preview

V4 is kept in the separate `v4/` directory so the earlier site remains
available at the repository root.

- **V4 Home:** https://hrkfreelance-droid.github.io/matcha-times-website/v4/en/index.html
- **V4 Our Matcha:** https://hrkfreelance-droid.github.io/matcha-times-website/v4/en/menu.html
- **V4 source branch:** https://github.com/hrkfreelance-droid/matcha-times-website/tree/redesign-v3/v4

## Deployment

GitHub Pages is enabled on `main` (root), serving this repo directly —
that's the live preview link above. Any other static host (Netlify,
Vercel, Cloudflare Pages, or the existing matcha-times.com hosting)
works the same way: point it at the repo root, no build command needed.
