/* MATCHA TIMES — v3 main.js
   Dependency-free: nav shrink/mobile menu, scroll reveals (IntersectionObserver),
   horizontal product scroller controls, masonry lightbox, and the franchise modal
   (keyboard-operable: Escape closes, focus trap, returns focus to trigger). */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------- HEADER SHRINK */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-shrunk", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------- MOBILE NAV */
  var hamburger = document.querySelector("[data-hamburger]");
  var mobileNav = document.querySelector("[data-mobile-nav]");
  var mobileNavClose = document.querySelector("[data-mobile-nav-close]");

  function openMobileNav() {
    mobileNav.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var firstLink = mobileNav.querySelector("a");
    if (firstLink) firstLink.focus();
  }
  function closeMobileNav() {
    mobileNav.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    hamburger.focus();
  }
  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", function () {
      var isOpen = mobileNav.classList.contains("is-open");
      isOpen ? closeMobileNav() : openMobileNav();
    });
    if (mobileNavClose) mobileNavClose.addEventListener("click", closeMobileNav);
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMobileNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) closeMobileNav();
    });
  }

  /* ---------------------------------------------------------- SCROLL REVEALS */
  var revealEls = document.querySelectorAll(".reveal-up, .reveal-fade, .reveal-stagger");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------- HSCROLL CONTROLS */
  document.querySelectorAll("[data-hscroll]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrap = btn.closest(".hscroll-wrap");
      var track = wrap && wrap.querySelector(".hscroll");
      if (!track) return;
      var amount = track.clientWidth * 0.8;
      track.scrollBy({ left: btn.dataset.hscroll === "next" ? amount : -amount, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------------------------------------------------------- MASONRY LIGHTBOX */
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector("[data-lightbox-cap]");
    var lbClose = lightbox.querySelector("[data-lightbox-close]");
    var lbPrev = lightbox.querySelector("[data-lightbox-prev]");
    var lbNext = lightbox.querySelector("[data-lightbox-next]");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-item]"));
    var current = -1;
    var lastFocused = null;

    function show(index) {
      if (!items.length) return;
      current = (index + items.length) % items.length;
      var el = items[current];
      var full = el.getAttribute("data-full") || el.querySelector("img").src;
      lbImg.src = full;
      lbImg.alt = el.querySelector("img").alt || "";
      lbCap.textContent = el.getAttribute("data-caption") || el.querySelector("img").alt || "";
    }
    function open(index) {
      lastFocused = document.activeElement;
      show(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }
    function close() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    }
    items.forEach(function (el, i) {
      el.addEventListener("click", function () { open(i); });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
      });
    });
    if (lbClose) lbClose.addEventListener("click", close);
    if (lbPrev) lbPrev.addEventListener("click", function () { show(current - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });
  }

  /* ---------------------------------------------------------- FRANCHISE MODAL */
  var fcOverlay = document.querySelector("[data-fc-overlay]");
  var fcModal = document.querySelector("[data-fc-modal]");
  if (fcOverlay && fcModal) {
    var fcClose = fcModal.querySelector("[data-fc-close]");
    var fcTriggers = document.querySelectorAll("[data-fc-trigger]");
    var fcLastFocused = null;

    function focusableEls() {
      return Array.prototype.slice.call(
        fcModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    }

    function openFc() {
      fcLastFocused = document.activeElement;
      fcOverlay.hidden = false;
      fcOverlay.classList.add("is-open");
      fcModal.classList.add("is-open");
      fcModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      var f = focusableEls();
      if (f.length) f[0].focus();
    }
    function closeFc() {
      fcOverlay.classList.remove("is-open");
      fcModal.classList.remove("is-open");
      fcModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      window.setTimeout(function () { fcOverlay.hidden = true; }, 300);
      if (fcLastFocused) fcLastFocused.focus();
    }
    fcTriggers.forEach(function (t) { t.addEventListener("click", openFc); });
    if (fcClose) fcClose.addEventListener("click", closeFc);
    fcOverlay.addEventListener("click", closeFc);
    document.addEventListener("keydown", function (e) {
      if (!fcModal.classList.contains("is-open")) return;
      if (e.key === "Escape") { closeFc(); return; }
      if (e.key === "Tab") {
        var f = focusableEls();
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }
})();
