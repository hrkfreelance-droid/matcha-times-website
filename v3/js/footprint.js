/* MATCHA TIMES — footprint.js
   The Global Footprint section on the Franchise page. Same data source
   as the Locations map, so the two can never disagree.

   Deliberately not: an uppercase eyebrow, an 01/02/03 sequence, a grid
   of identical country cards, a row of flag icons, or a statistic
   nobody can check. Each market is one line — country, what is there,
   which cities — set as a reading list, and the CTA goes to the map.
   A market whose store addresses are not published yet says exactly
   that, rather than showing "0 stores". */

(function () {
  "use strict";
  var host = document.querySelector("[data-footprint]");
  var data = window.MT_LOCATIONS;
  if (!host || !data) return;
  var h = data.helpers;

  data.markets.forEach(function (m) {
    var row = document.createElement("div");
    row.className = "footprint-market";

    var country = document.createElement("span");
    country.className = "country";
    country.textContent = m.country;
    row.appendChild(country);

    var detail = document.createElement("span");
    detail.className = "detail";

    var cities = h.citiesIn(m);
    if (m.stores.length) {
      detail.textContent = m.stores.length + (m.stores.length === 1 ? " store" : " stores");
      var c = document.createElement("span");
      c.className = "cities";
      c.textContent = cities.join(" · ");
      detail.appendChild(c);
    } else {
      detail.textContent = "Operating";
      var pending = document.createElement("span");
      pending.className = "cities";
      pending.textContent = "Store addresses not yet published";
      detail.appendChild(pending);
    }

    row.appendChild(detail);
    host.appendChild(row);
  });
})();
