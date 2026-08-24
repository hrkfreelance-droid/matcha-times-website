/* MATCHA TIMES — counts.js
   Every market / store / city figure printed anywhere on the site is
   written here from data/locations.js. Nothing is hand-typed into the
   HTML, so adding a store to the data file updates the Home page, the
   Franchise Global Footprint and the Locations page at once.

   The values sitting in the markup are fallbacks for a no-JS reader;
   they are overwritten on load. */

(function () {
  "use strict";
  var data = window.MT_LOCATIONS;
  if (!data || !data.helpers) return;
  var h = data.helpers;

  var WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven",
               "eight", "nine", "ten", "eleven", "twelve", "thirteen",
               "fourteen", "fifteen", "sixteen", "seventeen", "eighteen",
               "nineteen", "twenty"];
  function word(n) { return WORDS[n] !== undefined ? WORDS[n] : String(n); }

  var values = {
    "markets": h.marketCount(),
    "stores": h.storeCount(),
    "cities": h.cityCount(),
    "pending": h.marketsAwaitingDetail().length,
    "mapped": h.mappableCount()
  };

  Object.keys(values).forEach(function (key) {
    document.querySelectorAll("[data-mt-" + key + "]").forEach(function (el) {
      el.textContent = String(values[key]);
    });
    document.querySelectorAll("[data-mt-" + key + "-word]").forEach(function (el) {
      el.textContent = word(values[key]);
    });
  });

  /* Capitalise a number-word only where it genuinely opens a sentence,
     so "five countries" mid-sentence and "Five countries." at the start
     of one both come out right. */
  document.querySelectorAll("[data-mt-markets-word], [data-mt-stores-word], [data-mt-cities-word], [data-mt-pending-word], [data-mt-mapped-word]").forEach(function (el) {
    var prev = el.previousSibling;
    var before = prev ? (prev.textContent || "") : "";
    if (!prev || /(^|[.!?:])\s*$/.test(before)) {
      var t = el.textContent;
      el.textContent = t.charAt(0).toUpperCase() + t.slice(1);
    }
  });

  /* The names of the markets whose store addresses are not published
     yet, listed in words rather than shown as the number 0. */
  document.querySelectorAll("[data-mt-pending-names]").forEach(function (el) {
    var names = h.marketsAwaitingDetail().map(function (m) { return m.country; });
    el.textContent = names.length < 2
      ? (names[0] || "")
      : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  });
})();
