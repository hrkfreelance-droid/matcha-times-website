/* =========================================================================
   MATCHA TIMES — single source of truth for markets and stores.

   Used by:  en/locations.html (map + directory)
             en/franchise.html (Global Footprint)
             en/index.html     (Home locations section)

   Every number shown on the site (market count, store count, city count)
   is COMPUTED from this file. Nothing is hand-typed in the HTML.

   PROVENANCE — every address and coordinate below was read from the
   brand's own published Google Business listing, reached from the
   MATCHA TIMES country sites' own "Location" links:
     Japan     — matcha-times-japan-asakusa.netlify.app
     Cambodia  — machatimescambodia.netlify.app
     Thailand  — matcha-times-thailand.netlify.app
   Coordinates are the listing's own coordinates. NOTHING here is
   estimated, geocoded from a city name, or invented.

   Indonesia and Pakistan are confirmed operating markets by the client
   directly. No per-store address has been published for them yet, so
   their `stores` array is empty and the UI says so in words rather than
   dropping an unverified pin. Add stores here when addresses arrive —
   no other file needs to change.
   ========================================================================= */

window.MT_LOCATIONS = {
  updated: "2026-08",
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
      view: { latitude: -2.2, longitude: 117.9, zoom: 5 },
      /* Confirmed as an operating market by the client. Store addresses
         have not been published yet — so no pin is placed. */
      note: "An operating market. Individual store addresses have not been published yet.",
      siteUrl: null,
      siteLabel: null,
      stores: []
    },
    {
      country: "Pakistan",
      code: "PK",
      status: "operating",
      view: { latitude: 30.3, longitude: 69.4, zoom: 5 },
      note: "An operating market. Individual store addresses have not been published yet.",
      siteUrl: null,
      siteLabel: null,
      stores: []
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
