# MATCHA TIMES V3

Current static MATCHA TIMES website source.

This branch is `redesign-v3`. The current site is under `v3/` and is kept
separate from the legacy V2 files at the repository root.

## Live preview

- [MATCHA TIMES V3](https://matcha-times-v3.netlify.app/)
- [Home](https://matcha-times-v3.netlify.app/en/index.html)

## Repository

- [GitHub repository](https://github.com/hrkfreelance-droid/matcha-times-website)

## Version boundaries

- **V3 (current):** `redesign-v3` branch and `v3/` directory. This is the
  version used by the live preview above.
- **V2 (legacy):** `main` branch and the repository-root `en/`, `css/`,
  `js/`, and `assets/` directories. These files are retained for reference
  and are not the V3 deployment source.

No build step is required. Netlify publishes the `v3/` directory directly.

## Structure

```
v3/en/index.html        Home
v3/company.html         Company
v3/en/locations.html    Locations
v3/en/franchise.html    Franchise
v3/assets/              Local images and brand assets
v3/css/                 Styles
v3/js/                  Page behavior
```

## Editing content

Preview locally from the V3 directory:

```bash
cd v3
python3 -m http.server 8000
# open http://localhost:8000/en/index.html
```

## Documentation

- [`FACT_CHECK_REQUIRED.md`](./FACT_CHECK_REQUIRED.md) — business facts that need human confirmation before launch (supplier story, store locations, JP version, etc.)
- [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md) — where every photo came from, and what was deliberately excluded (AI-generated concept art)
- [`OPEN_SOURCE_REFERENCES.md`](./OPEN_SOURCE_REFERENCES.md) — open-source patterns consulted while designing the motion system (no code copied)

## Deployment

Deploy the `v3/` directory as the Netlify publish directory with no build
command. The production site is the live preview URL above.
