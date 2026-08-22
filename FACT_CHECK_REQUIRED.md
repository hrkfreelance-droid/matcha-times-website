# Fact-check required

This V2 build was written against the live production site
(`https://matcha-times.com`) as the factual reference, per the brief.
Real copy, menu items, countries of operation, and contact details were
read directly from `/`, `/en/index.html`, `/en/about.html`,
`/en/menu.html`, `/en/gallery.html`, `/en/fc.html`, and
`/en/contacts.html`. The items below are genuine conflicts or gaps
found while reading that content — they are deliberately **not**
resolved by guessing.

## 1. Matcha supplier — one source or several?
- Home page (`index.html`): *"We only use matcha directly sourced from
  Hamachaen, a long-established Japanese tea shop... over 150 years."*
- About page (`about.html`) and Menu page (`menu.html`): matcha is
  described as *"carefully selected from Japan's famous regions such
  as Uji (Kyoto), Shizuoka, and Nishio"* — three named regions, sold
  as three separate Ceremonial Matcha Can products, alongside an
  "Original Matcha Can."
- Franchise page (`fc.html`): *"100% domestically sourced from
  partnered Japanese tea farms"* (plural, unnamed).

These don't obviously reconcile: is Hamachaen the sole supplier (with
Uji/Shizuoka/Nishio being *Hamachaen's* regional lines), or one of
several partner farms? V2 copy uses the neutral, defensible version —
"matcha chosen from Japan's tea-growing regions" — and keeps the
1865/Hamachaen fact only where the original site stated it outright
(Home, Story, Menu intro). **Action needed:** confirm the supplier
structure so Story/Menu can state it precisely.

## 2. Countries of operation
Directly quoted from `fc.html`: *"We currently operate directly and
via franchise in Cambodia and Thailand, with plans to expand
worldwide, including Japan, the Philippines, Vietnam, and the Middle
East."* This is used verbatim on the new `locations.html` and in the
Home/Story location teasers. **No specific stores, addresses, or
OPEN/COMING SOON status per city are shown**, since none were given —
only the two sentences above exist as source material. **Action
needed:** supply a real store list (city, status) to make
`locations.html` more specific than "Cambodia and Thailand."

## 3. Outdated time-sensitive copy — removed
The old Home page said: *"applications opening in February 2025."*
That date is in the past relative to the current build and reads as
stale. V2's Franchise page replaces it with the non-time-bound
*"Applications are open now."* **Action needed:** confirm this is
still accurate, or supply a current date/status.

## 4. Template remnant copy — removed
The old Menu page (`menu.html`) footer contained: *"We don't care if
we're doing haute cuisine or burgers and pizza. We just do it right.
Always."* — this is leftover boilerplate from the original HTML
template, unrelated to MATCHA TIMES, and has been removed in V2. No
other pages were found to contain similar template remnants, but only
Home/About/Menu/Gallery/FC/Contact were read in full; a final pass
across the live JP pages was not performed (see item 6).

## 5. Contact form
The existing form (`contacts.html`) posts to
`https://matcha-times.com/PHPMailer-master/send_mail.php?lang=en`
with fields `name`, `email`, `messagge` (the misspelling is in the
live site's own field name). V2 preserves this **exactly** — action
URL, method, and the `messagge` field name — so the existing backend
keeps working unchanged. The real company email (`info@matcha-times.com`)
and address (2-4-11 Honcho, Nakano-ku, Tokyo 164-0012) are also carried
over verbatim from `contacts.html`. **Action needed:** none, unless
this endpoint has since changed.

## 6. Japanese (JP) version
The root domain (`matcha-times.com/`) serves a Japanese version with
its own nav/copy. This V2 pass only rebuilt `/en/`, per the "forget
everything, use matcha-times.com as reference" instruction that scoped
this session to the English site. The header shows a static "EN"
indicator rather than a working JP link, since no `/jp/` (or
equivalent) output was built this round. **Action needed:** decide
whether `/en/` V2 should ship standalone first, or whether the JP site
needs an equivalent renewal pass before launch — and if so, whether
existing JP copy should be preserved or also rewritten.

## 7. Social / brand handle
`Instagram: instagram.com/matchatimes.jp` was found linked from the
live Home page and is used in this build's footer. No other social
platforms were confirmed on the pages read. **Action needed:** confirm
before adding Facebook/TikTok/etc. links.
