/* =========================================================================
   MATCHA TIMES — single source of truth for markets and stores.

   Used by:  en/locations.html (map + directory)
             en/franchise.html (Global Footprint)
             en/index.html     (Home locations section)

   Every number shown on the site (market count, store count, city count)
   is COMPUTED from this file. Nothing is hand-typed in the HTML.

   PROVENANCE — every store below comes from a MATCHA TIMES country site,
   and every coordinate was read from the Google listing that site's own
   "Location" link points at. Nothing here is estimated, geocoded from a
   city name, or invented. Full per-store sourcing, including the exact
   listing each coordinate came from, is recorded in
   v3/LOCATION_SOURCES.md.

     Japan      matcha-times-japan-asakusa.netlify.app
     Cambodia   machatimescambodia.netlify.app
     Thailand   matcha-times-thailand.netlify.app
     Indonesia  matcha-times-indonesia.netlify.app
     Pakistan   matcha-times-pakistan.netlify.app

   All five are operating markets. There is no "coming soon" status in
   this file, because there is no market in it that is not open.
   ========================================================================= */

window.MT_LOCATIONS = {
  updated: "2026-08-23",
  markets: [
    {
      country: "Japan",
      code: "JP",
      status: "operating",
      /* Country-level view centre. Used ONLY to frame the map on a
         country, never rendered as a store pin. */
      view: { latitude: 35.71, longitude: 139.79, zoom: 12 },
      note: "The Tokyo store, and the origin of every photograph on this site.",
      siteUrl: "https://matcha-times-japan-asakusa.netlify.app/",
      siteLabel: "MATCHA TIMES Japan",
      instagram: "https://www.instagram.com/matchatimes.jp/",
      stores: [
        {
          storeName: "MATCHA TIMES Asakusa",
          city: "Tokyo",
          address: "1-9-2 Kaminarimon, Taito City, Tokyo 111-0034, Japan (West Building 2F)",
          latitude: 35.7104169,
          longitude: 139.7925488,
          hours: "9:00–17:30",
          phone: "+81 80-2645-5197",
          detailUrl: "https://matcha-times-japan-asakusa.netlify.app/",
          detailLabel: "View store",
          mapUrl: "https://www.google.com/maps?cid=15563342826355309481",
          image: "../assets/franchise/photo-library/1B21B130-B932-49FD-A61A-0DFA2C7A0F31.jpg",
          imageAlt: "The warm, lantern-lit interior seating area of a MATCHA TIMES store."
        }
      ]
    },
    {
      country: "Cambodia",
      code: "KH",
      status: "operating",
      view: { latitude: 12.45, longitude: 104.4, zoom: 7 },
      note: "Four stores across two cities — the brand's widest footprint.",
      siteUrl: "https://machatimescambodia.netlify.app/",
      siteLabel: "MATCHA TIMES Cambodia",
      instagram: "https://www.instagram.com/matchatimes.kh/",
      stores: [
        {
          storeName: "MATCHA TIMES BKK1",
          city: "Phnom Penh",
          address: "St 57, Phnom Penh, Cambodia",
          latitude: 11.5556516,
          longitude: 104.92457,
          hours: "7:30–16:00",
          phone: "078 220 228",
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=560871800071623634",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES GO",
          city: "Phnom Penh",
          address: "Exhibition Street 159, Sangkat Sras Chork, Khan Daun Penh, Phnom Penh 12201, Cambodia",
          latitude: 11.5777473,
          longitude: 104.9116592,
          hours: "12:00–20:00, closed Saturdays",
          phone: "096 402 4890",
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=2202289362950785147",
          image: null,
          imageAlt: null
        },
        {
          storeName: "Matcha Times Sala Kamreuk",
          city: "Siem Reap",
          address: "Sala Kanseng Village, Svay Dangkum Commune, Siem Reap, Cambodia",
          latitude: 13.3366048,
          longitude: 103.8679431,
          hours: "7:00–18:00",
          phone: "097 367 4978",
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=16054115864878236928",
          image: null,
          imageAlt: null
        },
        {
          storeName: "Matcha Times Sivutha",
          city: "Siem Reap",
          address: "Sivutha Blvd, Krong Siem Reap 17259, Cambodia",
          latitude: 13.3585678,
          longitude: 103.8543502,
          hours: "10:00–21:30, closed Sundays",
          phone: "078 935 110",
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=2774543405193003665",
          image: null,
          imageAlt: null
        }
      ]
    },
    {
      country: "Thailand",
      code: "TH",
      status: "operating",
      view: { latitude: 13.73, longitude: 100.56, zoom: 11 },
      note: "Three Bangkok stores, each on a different kind of site — a BTS station, an office tower, a street corner.",
      siteUrl: "https://matcha-times-thailand.netlify.app/",
      siteLabel: "MATCHA TIMES Thailand",
      instagram: "https://www.instagram.com/matchatimes.thailand/",
      stores: [
        {
          storeName: "MATCHA TIMES Phra Khanong BTS",
          city: "Bangkok",
          address: "Phra Khanong BTS Station, Phra Khanong, Khlong Toei, Bangkok 10110, Thailand",
          latitude: 13.7152178,
          longitude: 100.5911114,
          hours: "Every day 7:00–19:00",
          phone: null,
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=8033171644894382587",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES Silom",
          city: "Bangkok",
          address: "2 Thaniya Rd, Suriya Wong, Bang Rak, Bangkok 10500, Thailand",
          latitude: 13.7304529,
          longitude: 100.5329709,
          hours: "Every day 11:00–19:00",
          phone: null,
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=6175534791053436999",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES Asok",
          city: "Bangkok",
          address: "Interchange 21 Building, UL Floor, 399 Sukhumvit Rd, Khlong Toei Nuea, Watthana, Bangkok 10110, Thailand",
          latitude: 13.7366721,
          longitude: 100.5617089,
          hours: "Mon–Fri 8:00–17:30 · Sat 8:00–16:00",
          phone: null,
          detailUrl: null,
          mapUrl: "https://www.google.com/maps?cid=10554128021991762723",
          image: null,
          imageAlt: null
        }
      ]
    },
    {
      country: "Indonesia",
      code: "ID",
      status: "operating",
      view: { latitude: -6.24, longitude: 106.80, zoom: 12 },
      note: "One store in South Jakarta, open seven days.",
      siteUrl: "https://matcha-times-indonesia.netlify.app/",
      siteLabel: "MATCHA TIMES Indonesia",
      stores: [
        {
          storeName: "MATCHA TIMES Blok M",
          city: "Jakarta",
          address: "Jl. Sultan Hasanudin No.1, RT.3/RW.1, Melawai, Kebayoran Baru, South Jakarta City, Jakarta 12160, Indonesia",
          latitude: -6.2439774,
          longitude: 106.7982989,
          hours: "Mon–Thu 09:00–21:00 · Fri 09:00–22:00 · Sat 08:00–22:00 · Sun 08:00–21:00",
          phone: "+62 811-8888-6228",
          detailUrl: null,
          mapUrl: "https://maps.app.goo.gl/XPGK4mZ2MJD5wujn6",
          image: null,
          imageAlt: null
        }
      ]
    },
    {
      country: "Pakistan",
      code: "PK",
      status: "operating",
      view: { latitude: 31.6, longitude: 73.7, zoom: 8 },
      note: "Five stores — four across Lahore, one on the Lahore–Islamabad motorway.",
      siteUrl: "https://matcha-times-pakistan.netlify.app/",
      siteLabel: "MATCHA TIMES Pakistan",
      stores: [
        {
          storeName: "MATCHA TIMES DHA Phase 6",
          city: "Lahore",
          address: "149-MB, Sector J, DHA Phase 6, Lahore 54920, Pakistan",
          latitude: 31.4833268,
          longitude: 74.4561129,
          hours: "14:00–03:00 daily",
          phone: "+44 7432 419285",
          detailUrl: null,
          mapUrl: "https://maps.app.goo.gl/8LefUn4tQez13ra88",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES Gulberg",
          city: "Lahore",
          address: "4 A 3, Mian Mehmood Ali Kasoori Rd, Block A3, Gulberg III, Lahore 54660, Pakistan",
          latitude: 31.506953,
          longitude: 74.3550922,
          hours: "12:00–02:00 daily",
          phone: "+92 307 8856469",
          detailUrl: null,
          mapUrl: "https://maps.app.goo.gl/ZRPu7t8sv3vVZiNq9",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES Dolmen Mall Lahore",
          city: "Lahore",
          /* The published address is the mall itself; the coordinate is
             the mall's own listing, not a guess at the unit inside it. */
          address: "Dolmen Mall Lahore, DHA Phase 6, Lahore, Pakistan",
          latitude: 31.4677456,
          longitude: 74.4358948,
          hours: "Mon–Thu 10:00–23:00 · Fri 15:00–23:00 · Sat–Sun 10:00–23:00",
          phone: null,
          detailUrl: null,
          mapUrl: "https://maps.app.goo.gl/3gXqwndNVWsoUoUk9",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES Fazaia",
          city: "Lahore",
          address: "CA 66, Block K, Fazaia Housing Society, Lahore 54920, Pakistan",
          latitude: 31.3681226,
          longitude: 74.2360008,
          hours: "12:00–01:00 daily",
          phone: "+44 7432 419285",
          detailUrl: null,
          mapUrl: "https://maps.app.goo.gl/4KVt6CXYks8wDLLn7",
          image: null,
          imageAlt: null
        },
        {
          storeName: "MATCHA TIMES M2 Bhera North",
          city: "Bhera",
          address: "M2 Bhera North Service Area, Lahore–Islamabad Motorway, M-2, Bhera 40540, Pakistan",
          latitude: 32.4540356,
          longitude: 72.885413,
          hours: "11:00–02:00 daily",
          phone: null,
          detailUrl: null,
          mapUrl: "https://maps.app.goo.gl/bHcMngLY96t1p9tj6",
          image: null,
          imageAlt: null
        }
      ]
    }
  ]
};

/* ---- Derived helpers. Anything the pages display comes from here. ---- */
window.MT_LOCATIONS.helpers = (function (data) {
  var markets = data.markets;
  function allStores() {
    return markets.reduce(function (acc, m) {
      return acc.concat(m.stores.map(function (s) {
        return Object.assign({}, s, { country: m.country, code: m.code });
      }));
    }, []);
  }
  function mappable() {
    return allStores().filter(function (s) {
      return typeof s.latitude === "number" && typeof s.longitude === "number";
    });
  }
  function cities() {
    var seen = {};
    allStores().forEach(function (s) { seen[s.country + "|" + s.city] = true; });
    return Object.keys(seen);
  }
  return {
    marketCount: function () { return markets.length; },
    storeCount: function () { return allStores().length; },
    cityCount: function () { return cities().length; },
    mappableCount: function () { return mappable().length; },
    allStores: allStores,
    mappable: mappable,
    /* Markets with no published store records yet — rendered in words,
       never as the number 0. */
    marketsAwaitingDetail: function () {
      return markets.filter(function (m) { return m.stores.length === 0; });
    },
    marketsWithStores: function () {
      return markets.filter(function (m) { return m.stores.length > 0; });
    },
    citiesIn: function (market) {
      var order = [];
      market.stores.forEach(function (s) {
        if (order.indexOf(s.city) === -1) order.push(s.city);
      });
      return order;
    }
  };
})(window.MT_LOCATIONS);
