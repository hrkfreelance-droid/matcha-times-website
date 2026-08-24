/* MATCHA TIMES V4 — Home media and social data presentation.
   Data comes from window.MT_SOCIAL / window.MT_PRESS (data/social.js,
   data/press.js) — plain inline scripts, not fetched JSON, so rendering
   never depends on fetch() succeeding. That matters because fetch() of a
   local JSON file is blocked by the browser over file://, which used to
   leave these sections completely empty (a large blank gap) whenever the
   page was opened directly from disk instead of through a server. This
   script never scrapes profiles or embeds external feeds; it only renders
   verified links already present in those two files. */
(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function assetPath(path) {
    return path && path.indexOf("/") === 0 ? path : "../" + path;
  }

  function renderSocial(data) {
    var gallery = document.querySelector("[data-social-visuals]");
    var list = document.querySelector("[data-social-list]");
    if (!gallery || !list) return;

    gallery.innerHTML = (data.visuals || []).map(function (visual, index) {
      return '<figure class="social-visual social-visual-' + (index + 1) + '">' +
        '<img src="' + escapeHtml(assetPath(visual.src)) + '" alt="' + escapeHtml(visual.alt) + '" loading="lazy">' +
        '<figcaption>' + escapeHtml(visual.caption) + '</figcaption>' +
        '</figure>';
    }).join("");

    var activeMarkets = (data.countries || []).filter(function (market) {
      return market.accounts && market.accounts.length;
    });

    list.innerHTML = activeMarkets.map(function (market) {
      var accounts = market.accounts.map(function (account) {
        var label = account.handle ? account.platform + " " + account.handle : account.platform;
        return '<a class="social-account" href="' + escapeHtml(account.profileUrl) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="social-account-platform">' + escapeHtml(account.platform) + '</span>' +
          '<span>' + escapeHtml(label) + '</span>' +
          '<span class="social-account-arrow" aria-hidden="true">↗</span>' +
        '</a>';
      }).join("");
      return '<div class="social-market">' +
        '<h3>' + escapeHtml(market.country) + '</h3>' +
        '<div class="social-account-list">' + accounts + '</div>' +
      '</div>';
    }).join("");
  }

  function renderPress(items) {
    var list = document.querySelector("[data-press-list]");
    var distribution = document.querySelector("[data-press-distribution]");
    if (!list) return;

    var homeItems = (items || []).filter(function (item) {
      return item.type !== "syndicated";
    });

    list.innerHTML = homeItems.map(function (item, index) {
      var action = item.type === "partner" ? "View source" : "Read release";
      var source = item.source === "TOKYU DEPARTMENT STORE"
        ? "TOKYU Department Store"
        : item.source;
      var date = String(item.date || "").replace(/-/g, ".");
      return '<article class="press-item press-item-' + (index === 0 ? "primary" : "secondary") + '">' +
        '<div class="press-item-meta"><span>' + escapeHtml(source) + '</span><time datetime="' + escapeHtml(item.date) + '">' + escapeHtml(date) + '</time></div>' +
        '<div class="press-item-content"><h3>' + escapeHtml(item.title) + '</h3>' +
        '<a class="press-item-action" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(action) + ' <span aria-hidden="true">→</span></a></div>' +
      '</article>';
    }).join("");

    if (distribution) {
      var channels = [];
      (items || []).forEach(function (item) {
        (item.syndicatedThrough || []).forEach(function (channel) {
          if (channels.indexOf(channel) === -1) channels.push(channel);
        });
      });
      distribution.innerHTML = channels.length
        ? '<span>Also distributed through</span> ' + channels.map(escapeHtml).join(" · ") + '<span class="press-distribution-note"> — syndicated distribution.</span>'
        : "";
    }
  }

  function init() {
    if (document.querySelector("[data-social-list]") && window.MT_SOCIAL) {
      renderSocial(window.MT_SOCIAL);
    }
    if (document.querySelector("[data-press-list]") && window.MT_PRESS) {
      renderPress(window.MT_PRESS);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}());
