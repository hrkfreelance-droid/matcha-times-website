# MATCHA TIMES — location sourcing

Where every store, address and coordinate in `v3/data/locations.js` came
from. Checked **2026-08-23**.

The rule this file exists to enforce: **no coordinate on the map is
estimated.** Each one was read from the Google listing that the brand's
own country site links to, by opening that link and reading the
resolved place URL. Nothing was geocoded from a city or a street name.

## Country sites (the primary sources)

| Market | Country site | Stores |
|---|---|---|
| Japan | https://matcha-times-japan-asakusa.netlify.app/ | 1 |
| Cambodia | https://machatimescambodia.netlify.app/ | 4 |
| Thailand | https://matcha-times-thailand.netlify.app/ | 3 |
| Indonesia | https://matcha-times-indonesia.netlify.app/ | 1 |
| Pakistan | https://matcha-times-pakistan.netlify.app/ | 5 |

**Totals — 5 countries · 14 stores · 7 cities · 14 map markers.**
These are computed from the data file at runtime, never typed into a
page.

Independently corroborated by the brand's own A5 menu flyer
(`v3/assets/menu-source/asakusa-menu-flyer.jpg`), whose "MATCHA TIMES
Around the World" map pins exactly these five countries: Pakistan,
Japan, Thailand, Cambodia, Indonesia.

## Per store

| Store | City | Address from | Coordinate from | Lat, Lng |
|---|---|---|---|---|
| MATCHA TIMES Asakusa | Tokyo | Google listing | `?cid=15563342826355309481` → `/maps/place/MATCHA+TIMES+Asakusa/@35.7104169,139.7925488` | 35.7104169, 139.7925488 |
| MATCHA TIMES BKK1 | Phnom Penh | Google listing | `?cid=560871800071623634` → `/maps/place/MATCHA+TIMES+BKK1/@11.5556516,104.92457` | 11.5556516, 104.92457 |
| MATCHA TIMES GO | Phnom Penh | Google listing | `?cid=2202289362950785147` | 11.5777473, 104.9116592 |
| Matcha Times Sala Kamreuk | Siem Reap | Google listing | `?cid=16054115864878236928` | 13.3366048, 103.8679431 |
| Matcha Times Sivutha | Siem Reap | Google listing | `?cid=2774543405193003665` | 13.3585678, 103.8543502 |
| MATCHA TIMES Phra Khanong BTS | Bangkok | Google listing | `?cid=8033171644894382587` | 13.7152178, 100.5911114 |
| MATCHA TIMES Silom | Bangkok | Google listing | `?cid=6175534791053436999` | 13.7304529, 100.5329709 |
| MATCHA TIMES Asok | Bangkok | Google listing | `?cid=10554128021991762723` | 13.7366721, 100.5617089 |
| MATCHA TIMES Blok M | Jakarta | Indonesia site | `maps.app.goo.gl/XPGK4mZ2MJD5wujn6` → `/maps/place/Matcha+Times+Blok+M/@-6.2439774,106.7982989` | -6.2439774, 106.7982989 |
| MATCHA TIMES DHA Phase 6 | Lahore | Pakistan site | `maps.app.goo.gl/8LefUn4tQez13ra88` | 31.4833268, 74.4561129 |
| MATCHA TIMES Gulberg | Lahore | Pakistan site | `maps.app.goo.gl/ZRPu7t8sv3vVZiNq9` | 31.506953, 74.3550922 |
| MATCHA TIMES Dolmen Mall Lahore | Lahore | Pakistan site | `maps.app.goo.gl/3gXqwndNVWsoUoUk9` | 31.4677456, 74.4358948 |
| MATCHA TIMES Fazaia | Lahore | Pakistan site | `maps.app.goo.gl/4KVt6CXYks8wDLLn7` | 31.3681226, 74.2360008 |
| MATCHA TIMES M2 Bhera North | Bhera | Pakistan site | `maps.app.goo.gl/bHcMngLY96t1p9tj6` | 32.4540356, 72.885413 |

## Things worth knowing before this data is published

1. **Cambodia and Thailand publish no street numbers.** Their country
   sites give only a Google listing link. The addresses in the data
   file are the ones on those listings, so a few are coarse — "St 57,
   Phnom Penh" is genuinely all the listing carries. The coordinates
   are exact regardless.

2. **Four Pakistan listings resolve under the HaoChi name** — DHA Phase
   6 resolves as "HaoChi Drinks", Gulberg as "HaoChi Gulberg", Fazaia as
   "Haochi Drinks Falcon Downtown Fazaia", Bhera as "HaoChi Reserve".
   This is consistent rather than contradictory: the MATCHA TIMES
   billboard in `v3/assets/franchise/photo-library/IMG_2895.jpg` reads
   "HaoChi · FALCON DOWNTOWN, FAZAIA · OPENING SOON · MATCHA TIMES ·
   ONE LOCATION. TWO EXPERIENCES." The two brands share the site.
   Worth confirming with the client which name should be shown to the
   public per store.

3. **Dolmen Mall Lahore's coordinate is the mall's**, not the unit's.
   The published address is the mall itself, so the mall's own listing
   is the most precise honest position available. It is not a guess.

4. **IMG_2895.jpg stays out of the Photo Library.** The Fazaia store is
   real and is now in the data, but that photograph is of an
   "OPENING SOON" billboard — it documents a moment before the store
   opened, so it cannot stand in a gallery of what the stores look like
   now. This is a timeline judgement, not a doubt about the market.

5. **Missing coordinates: none.** All 14 stores resolved.

## Adding a store

Add it to `v3/data/locations.js` and nothing else changes: the map, the
directory, the Franchise Global Footprint and the Home counts all read
from that one file. If a new store has no verifiable coordinate, leave
`latitude`/`longitude` off — it will appear in the directory and simply
not get a pin. Then add a row here.
