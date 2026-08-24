/* MATCHA TIMES — map.js
   Locations map and directory.

   Library: Leaflet 1.9.4 (BSD-2-Clause), vendored into js/vendor/leaflet
   so the page has no external runtime dependency and needs no API key,
   account or billing. Tiles: OpenStreetMap's standard raster tiles,
   attributed as their tile usage policy requires — this is a low-volume
   brand site, well inside the policy's bounds, and the tiles are
   requested straight from the browser rather than proxied or cached.

   Nothing here invents a position. Markers are drawn only for stores
   that carry real coordinates in data/locations.js — every one of which
   was read from that store's own published listing, never geocoded from
   a city name. A store without a coordinate would still be listed in the
   directory; it simply would not get a pin. */

(function () {
  "use strict";

  var el = document.getElementById("mt-map");
  var data = window.MT_LOCATIONS;
  if (!el || !data || typeof L === "undefined") return;

  var h = data.helpers;
  var markets = data.markets;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------- MAP */
  var map = L.map(el, {
    scrollWheelZoom: false,      /* never hijack the page scroll */
    zoomControl: true,
    worldCopyJump: true,
    minZoom: 2
  });
  map.attributionControl.setPrefix("");

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);

  /* Two-finger pan on touch, so a one-finger scroll still scrolls the
     page rather than dragging the map away underneath the reader. */
  if (L.Browser.mobile) {
    map.dragging.disable();
    map.on("touchstart", function () {});
    el.addEventListener("touchstart", function (e) {
      if (e.touches.length > 1) map.dragging.enable();
    }, { passive: true });
    el.addEventListener("touchend", function () {
      if (map.dragging.enabled()) map.dragging.disable();
    }, { passive: true });
    /* An explicit control, because a map you cannot pan is not a map. */
    var unlock = L.control({ position: "bottomleft" });
    unlock.onAdd = function () {
      var b = L.DomUtil.create("button", "leaflet-bar mt-map-unlock");
      b.type = "button";
      b.textContent = "Enable panning";
      b.setAttribute("aria-pressed", "false");
      L.DomEvent.on(b, "click", function (ev) {
        L.DomEvent.stop(ev);
        var on = !map.dragging.enabled();
        if (on) { map.dragging.enable(); b.textContent = "Panning on"; b.setAttribute("aria-pressed", "true"); }
        else { map.dragging.disable(); b.textContent = "Enable panning"; b.setAttribute("aria-pressed", "false"); }
      });
      return b;
    };
    unlock.addTo(map);
  }

  /* Leaflet ships its zoom controls as <a href="#">, which is exactly
     the dead link this site does not allow anywhere else. Convert them
     to real buttons in the accessibility tree, and keep Enter/Space
     working now that they are no longer links. */
  (function fixZoomControls() {
    el.querySelectorAll(".leaflet-control-zoom a").forEach(function (a) {
      a.removeAttribute("href");
      a.setAttribute("role", "button");
      a.setAttribute("tabindex", "0");
      a.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); a.click(); }
      });
    });
  })();

  function pinIcon(label) {
    var cluster = !!label;
    return L.divIcon({
      className: "mt-marker",
      html: '<span class="mt-pin' + (cluster ? " is-cluster" : "") + '">' + (cluster ? label : "") + "</span>",
      iconSize: cluster ? [36, 36] : [26, 26],
      iconAnchor: cluster ? [18, 18] : [13, 13],
      popupAnchor: [0, cluster ? -20 : -15]
    });
  }

  function popupHtml(store) {
    var links = [];
    if (store.detailUrl) {
      links.push('<a href="' + store.detailUrl + '" target="_blank" rel="noopener">' + (store.detailLabel || "View store") + "</a>");
    }
    if (store.mapUrl) {
      links.push('<a href="' + store.mapUrl + '" target="_blank" rel="noopener">Directions</a>');
    }
    return '<span class="pop-name">' + store.storeName + "</span>" +
      '<span class="pop-place">' + store.city + " · " + store.country + "</span>" +
      '<p class="pop-addr">' + store.address + "</p>" +
      (store.hours ? '<p class="pop-addr">' + store.hours + "</p>" : "") +
      (links.length ? '<span class="pop-links">' + links.join("") + "</span>" : "");
  }

  /* ------------------------------------------- MARKERS + CITY GROUPS
     Bangkok has three stores and Phnom Penh and Siem Reap two each; at a
     world view those pins sit on top of one another. Below zoom 9 the
     map shows one marker per city carrying the store count, and above it
     the individual stores. */
  var storeMarkers = {};   /* storeName -> marker */
  var cityMarkers = [];
  var storeLayer = L.layerGroup();
  var cityLayer = L.layerGroup();

  var mappable = h.mappable();
  var byCity = {};

  mappable.forEach(function (s) {
    var key = s.country + "|" + s.city;
    (byCity[key] = byCity[key] || []).push(s);

    var m = L.marker([s.latitude, s.longitude], {
      icon: pinIcon(null),
      keyboard: true,
      title: s.storeName + " — " + s.city + ", " + s.country,
      alt: s.storeName
    });
    m.bindPopup(popupHtml(s), { maxWidth: 280, autoPan: false });
    m.addTo(storeLayer);
    storeMarkers[s.storeName] = m;
  });

  Object.keys(byCity).forEach(function (key) {
    var group = byCity[key];
    var lat = group.reduce(function (a, s) { return a + s.latitude; }, 0) / group.length;
    var lng = group.reduce(function (a, s) { return a + s.longitude; }, 0) / group.length;
    var city = group[0].city, country = group[0].country;
    var m = L.marker([lat, lng], {
      icon: pinIcon(String(group.length)),
      title: city + ", " + country + " — " + group.length + (group.length === 1 ? " store" : " stores"),
      alt: city + ", " + country
    });
    m.on("click", function () { focusCity(country, city); });
    m.addTo(cityLayer);
    cityMarkers.push(m);
  });

  function applyZoomLayer() {
    var z = map.getZoom();
    if (z >= 9) {
      if (map.hasLayer(cityLayer)) map.removeLayer(cityLayer);
      if (!map.hasLayer(storeLayer)) map.addLayer(storeLayer);
    } else {
      if (map.hasLayer(storeLayer)) map.removeLayer(storeLayer);
      if (!map.hasLayer(cityLayer)) map.addLayer(cityLayer);
    }
  }
  map.on("zoomend", applyZoomLayer);

  /* ------------------------------------------------------ WORLD VIEW
     fitBounds over every store, so all five markets are in frame at
     once without a hard-coded centre or zoom. */
  function worldBounds() {
    var pts = mappable.map(function (s) { return [s.latitude, s.longitude]; });
    markets.forEach(function (m) {
      if (m.view) pts.push([m.view.latitude, m.view.longitude]);
    });
    return L.latLngBounds(pts).pad(0.12);
  }
  function showWorld() {
    map.fitBounds(worldBounds(), { animate: !reduceMotion });
  }
  showWorld();
  applyZoomLayer();

  /* ---------------------------------------------------- DIRECTORY */
  var directory = document.querySelector("[data-directory]");
  var filterBar = document.querySelector("[data-country-filter]");
  var activeCountry = null;

  function marketByCountry(name) {
    return markets.filter(function (m) { return m.country === name; })[0];
  }

  function revealMap() {
    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
      inline: "nearest"
    });
  }

  function focusCountry(name) {
    var m = marketByCountry(name);
    if (!m) return;
    activeCountry = name;
    renderFilterState();
    renderDirectory();
    var pts = m.stores
      .filter(function (s) { return typeof s.latitude === "number"; })
      .map(function (s) { return [s.latitude, s.longitude]; });
    if (pts.length > 1) map.fitBounds(L.latLngBounds(pts).pad(0.5), { animate: !reduceMotion });
    else if (pts.length === 1) map.setView(pts[0], 13, { animate: !reduceMotion });
    else if (m.view) map.setView([m.view.latitude, m.view.longitude], m.view.zoom, { animate: !reduceMotion });
    revealMap();
    announce(name + " selected." + (pts.length ? "" : " No store pins — addresses not published yet."));
  }

  function focusCity(country, city) {
    var m = marketByCountry(country);
    if (!m) return;
    var pts = m.stores
      .filter(function (s) { return s.city === city && typeof s.latitude === "number"; })
      .map(function (s) { return [s.latitude, s.longitude]; });
    if (!pts.length) return;
    if (pts.length > 1) map.fitBounds(L.latLngBounds(pts).pad(0.6), { animate: !reduceMotion, maxZoom: 14 });
    else map.setView(pts[0], 15, { animate: !reduceMotion });
    revealMap();
    announce(city + ", " + country + " — " + pts.length + (pts.length === 1 ? " store." : " stores."));
  }

  function focusStore(storeName) {
    var m = storeMarkers[storeName];
    if (!m) return;
    map.setView(m.getLatLng(), 16, { animate: !reduceMotion });
    revealMap();
    map.once("moveend", function () {
      m.openPopup();
      document.querySelectorAll(".leaflet-marker-icon.is-active").forEach(function (icon) {
        icon.classList.remove("is-active");
      });
      if (m.getElement()) m.getElement().classList.add("is-active");
    });
    if (map.getZoom() >= 16) m.openPopup();
    document.querySelectorAll(".dir-store-focus").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.store === storeName);
    });
    announce(storeName + " focused on the map.");
  }

  var live = document.querySelector("[data-map-live]");
  function announce(msg) { if (live) live.textContent = msg; }

  /* ---- Country filter chips ---- */
  function renderFilterState() {
    if (!filterBar) return;
    filterBar.querySelectorAll(".country-chip").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.country === (activeCountry || "") ? "true" : "false");
    });
  }

  if (filterBar) {
    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "country-chip";
    allBtn.dataset.country = "";
    allBtn.textContent = "All markets";
    allBtn.addEventListener("click", function () {
      activeCountry = null;
      renderFilterState();
      renderDirectory();
      showWorld();
      announce("Showing all markets.");
    });
    filterBar.appendChild(allBtn);

    markets.forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "country-chip";
      b.dataset.country = m.country;
      b.textContent = m.country;
      b.addEventListener("click", function () { focusCountry(m.country); });
      filterBar.appendChild(b);
    });
    renderFilterState();
  }

  /* ---- Country / city / store list ----
     Everything on the map is reachable here without touching the map. */
  function renderDirectory() {
    if (!directory) return;
    directory.innerHTML = "";
    var shown = activeCountry
      ? markets.filter(function (m) { return m.country === activeCountry; })
      : markets;

    shown.forEach(function (m) {
      var wrap = document.createElement("div");
      wrap.className = "dir-country";

      var head = document.createElement("div");
      head.className = "dir-country-head";

      var name = document.createElement("button");
      name.type = "button";
      name.className = "dir-country-name";
      name.textContent = m.country;
      name.setAttribute("aria-label", "Zoom the map to " + m.country);
      name.addEventListener("click", function () { focusCountry(m.country); });
      head.appendChild(name);

      var meta = document.createElement("span");
      meta.className = "dir-country-meta";
      meta.textContent = m.stores.length
        ? m.stores.length + (m.stores.length === 1 ? " store" : " stores")
        : "Operating";
      head.appendChild(meta);
      wrap.appendChild(head);

      if (m.note) {
        var note = document.createElement("p");
        note.className = "dir-country-note";
        note.textContent = m.note;
        wrap.appendChild(note);
      }

      var citiesWrap = document.createElement("div");
      citiesWrap.className = "dir-cities";

      h.citiesIn(m).forEach(function (city) {
        var cityWrap = document.createElement("div");
        cityWrap.className = "dir-city";

        var cityBtn = document.createElement("button");
        cityBtn.type = "button";
        cityBtn.className = "dir-city-name";
        cityBtn.textContent = city;
        cityBtn.setAttribute("aria-label", "Zoom the map to " + city + ", " + m.country);
        cityBtn.addEventListener("click", function () { focusCity(m.country, city); });
        cityWrap.appendChild(cityBtn);

        m.stores.filter(function (s) { return s.city === city; }).forEach(function (s) {
          var row = document.createElement("div");
          row.className = "dir-store";

          var b = document.createElement("button");
          b.type = "button";
          b.className = "dir-store-focus";
          b.dataset.store = s.storeName;
          b.setAttribute("aria-label", "Show " + s.storeName + " on the map");
          b.innerHTML =
            '<span class="name"></span><span class="addr"></span>' +
            (s.hours ? '<span class="hours"></span>' : "") +
            '<span class="map-hint">View on map <span aria-hidden="true">→</span></span>';
          b.querySelector(".name").textContent = s.storeName;
          b.querySelector(".addr").textContent = s.address;
          if (s.hours) b.querySelector(".hours").textContent = s.hours;
          b.addEventListener("click", function () { focusStore(s.storeName); });
          row.appendChild(b);

          /* A normal "View store →" link, exactly like every other
             store entry's treatment — only rendered when the store
             carries its own detailUrl. Nothing is invented for stores
             that don't have one. */
          if (s.detailUrl) {
            var link = document.createElement("a");
            link.className = "dir-store-link link-arrow";
            link.href = s.detailUrl;
            link.target = "_blank";
            link.rel = "noopener";
            link.innerHTML = (s.detailLabel || "View store") +
              '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            row.appendChild(link);
          }

          cityWrap.appendChild(row);
        });

        citiesWrap.appendChild(cityWrap);
      });

      wrap.appendChild(citiesWrap);

      if (!m.stores.length) {
        var pending = document.createElement("p");
        pending.className = "dir-pending";
        pending.textContent = "Store addresses for this market have not been published yet, so there is no pin on the map.";
        wrap.appendChild(pending);
      }

      if (m.siteUrl || m.instagram) {
        var links = document.createElement("div");
        links.className = "dir-links";
        if (m.siteUrl) {
          var a = document.createElement("a");
          a.href = m.siteUrl;
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = m.siteLabel || m.country;
          links.appendChild(a);
        }
        if (m.instagram) {
          var ig = document.createElement("a");
          ig.href = m.instagram;
          ig.target = "_blank";
          ig.rel = "noopener";
          ig.textContent = "Instagram";
          links.appendChild(ig);
        }
        wrap.appendChild(links);
      }

      directory.appendChild(wrap);
    });
  }

  renderDirectory();

  /* Leaflet needs a nudge when its container was laid out after init,
     and again after a theme swap repaints the tile filter. */
  window.setTimeout(function () { map.invalidateSize(); }, 250);
  window.addEventListener("resize", function () { map.invalidateSize(); });
  window.addEventListener("mt:themechange", function () { map.invalidateSize(); });
})();
