# v4 Content Sources

Internal record only — not linked from any public page.

## Structure
v4 is a copy of v3 (design system, CSS, JS, locations/press/social data, Franchise and Locations pages carried forward largely as-is) plus:
- New: `en/about.html`, `en/menu.html` ("Our Matcha"), `en/contact.html`
- Moved: `company.html` → `en/company.html` (was at v3 root)
- Restructured: `en/index.html` (Home) — trimmed nav, added About/Our Matcha cross-links, added two 0824 images to the Hero background rotation
- Map: `css/tokens.css` / `css/components.css` — OSM tile filter changed to a dark, inverted+hue-rotated charcoal-green in both themes (was bright/neutral by default; only Matcha Mode had a filter before)

## Old site (root `/en/*.html`, `/assets/`) — content reused
| Old page | Reused for | Notes |
|---|---|---|
| `en/story.html` | `v4/en/about.html` | Paraphrased, not copied verbatim. Dropped unverifiable claims ("1865", "150 years", exclusive-supplier language, city counts). |
| `en/menu.html` | `v4/en/menu.html` | Full drink/dessert/gift name list reused; added "Selections vary by location" qualifier since not all items have a confirmed current photo/location. |
| `en/contacts.html` | `v4/en/contact.html` | Form fields and the real `send_mail.php` POST endpoint reused (already live in production); fixed a `name="messagge"` typo. |
| `v3/company.html` | `v4/en/company.html` | Unchanged content, only path/nav fixed for its new location. |

## 0824/ (new AI-generated editorial images) — checked 2026-08-24
All copied into `v4/assets/img/editorial/`, converted to WebP (cwebp -q82, resized to 1600px wide), originals not modified.

**Used:**
- `tea-fields-mist-a.webp`, `tea-fields-mist-b.webp` — Hero background rotation candidates + About intro. Atmosphere only, not claimed as a specific real farm.
- `chasen-bowl-still-life.webp` — About "Tradition × Everyday".
- `whisking-matcha-hands.webp` — About "Craft".
- `matcha-taiyaki-editorial.webp`, `matcha-soft-serve-editorial.webp` — Our Matcha desserts section, used only where no real product photo exists; never captioned as "the exact plating served."
- `matcha-gift-set-boxed.webp`, `matcha-gift-set-flatlay.webp` — Our Matcha gifts section, supporting real gift photography.

**Rejected:**
- Two cutout/floating drink PNGs (plain matcha latte, strawberry layered) — redundant with existing real product photography already used site-wide (`assets/menu/product-*.webp`); real photos preferred.
- Café/kitchen interior shot — risk of being read as a real MATCHA TIMES store interior; not used anywhere.
- One extra matcha-powder splash close-up — no clear section role, skipped to avoid image bloat.
- `stone-mill-still-life.webp` / `stone-mill-vertical.webp` — removed from V4 in the final pass; stone-mill imagery is not part of the V4 art direction.

## Facts not confirmed — left as "To be confirmed" or omitted
- Company representative, established date, capital, employee count, corporate number (`en/company.html`, marked `<!-- COMPANY INFO TODO -->`).
- Exact matcha sourcing/supplier relationship — old site used conflicting claims (single supplier "Hamachaen" vs. multiple regions, "1865" vs. "150 years"); v4 uses only the safe, defensible phrasing ("regions including Uji, Shizuoka, and Nishio").
- Country/city counts — no page states a specific customer or city count that isn't sourced from `data/locations.js`.
