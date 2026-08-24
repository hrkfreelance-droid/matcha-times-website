/* MATCHA TIMES — v3 main.js
   Dependency-free. Header behaviour, mobile drawer, MATCHA mode, scroll
   reveals, the product scroller, one reusable gallery/lightbox used by
   both Store Concepts and the Photo Library, and the franchise Quick
   View. Every dialog locks background scroll, traps focus, closes on
   Escape and returns focus to whatever opened it. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------ SCROLL LOCK
     Shared by the drawer, the lightbox and the Quick View so that two
     overlapping dialogs can never leave the page permanently stuck.
     Keeps the scroll position, and compensates for the scrollbar so the
     page does not jump sideways when it locks. */
  var lock = (function () {
    var depth = 0, y = 0;
    return {
      on: function () {
        if (depth++ > 0) return;
        y = window.scrollY || window.pageYOffset || 0;
        var sbw = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.position = "fixed";
        document.body.style.top = -y + "px";
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";
        if (sbw > 0) document.body.style.paddingRight = sbw + "px";
      },
      off: function () {
        if (depth === 0) return;
        if (--depth > 0) return;
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.width = "";
        document.body.style.paddingRight = "";
        window.scrollTo(0, y);
      },
      isLocked: function () { return depth > 0; }
    };
  })();

  /* ------------------------------------------------------ FOCUS TRAP */
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
  function trap(container, e) {
    if (e.key !== "Tab") return;
    var f = Array.prototype.slice.call(container.querySelectorAll(FOCUSABLE))
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ====================================================== MATCHA MODE
     The theme is applied before first paint by the inline snippet in each
     page head; this only wires the controls and keeps them in sync. */
  var THEME_KEY = "mt-theme";
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "matcha" ? "matcha" : "paper";
  }
  function syncThemeControls() {
    var on = currentTheme() === "matcha";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var state = btn.querySelector("[data-theme-state]");
      if (state) state.textContent = on ? "On" : "Off";
    });
  }
  function setTheme(name) {
    if (name === "matcha") document.documentElement.setAttribute("data-theme", "matcha");
    else document.documentElement.removeAttribute("data-theme");
    try { window.localStorage.setItem(THEME_KEY, name); } catch (err) { /* private mode */ }
    syncThemeControls();
    window.dispatchEvent(new CustomEvent("mt:themechange", { detail: { theme: name } }));
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(currentTheme() === "matcha" ? "paper" : "matcha");
    });
  });
  syncThemeControls();

  /* ====================================================== HEADER
     Shrinks onto the page ground, then retracts while the reader moves
     down and returns as soon as they move up — so it stops slicing every
     section in half without costing anyone the navigation. Never hides
     while a dialog is open, or near the top of the page. */
  var header = document.querySelector("[data-site-header]");
  if (header) {
    var lastY = window.scrollY, ticking = false;
    var HIDE_AFTER = 340;   /* px — roughly past the hero/intro */
    var DELTA = 6;
    function onHeaderScroll() {
      var y = window.scrollY;
      header.classList.toggle("is-shrunk", y > 40);
      if (lock.isLocked() || header.classList.contains("nav-locked")) {
        header.classList.remove("is-hidden");
      } else if (y < HIDE_AFTER) {
        header.classList.remove("is-hidden");
      } else if (y - lastY > DELTA) {
        header.classList.add("is-hidden");
      } else if (lastY - y > DELTA) {
        header.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    }
    onHeaderScroll();
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(onHeaderScroll); ticking = true; }
    }, { passive: true });
    /* A keyboard user tabbing into the header must always see it. */
    header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
  }

  /* ====================================================== MOBILE NAV */
  var hamburger = document.querySelector("[data-hamburger]");
  var mobileNav = document.querySelector("[data-mobile-nav]");
  var mobileNavClose = document.querySelector("[data-mobile-nav-close]");

  if (hamburger && mobileNav) {
    var navOpen = false;
    function openMobileNav() {
      navOpen = true;
      mobileNav.classList.add("is-open");
      mobileNav.removeAttribute("aria-hidden");
      hamburger.setAttribute("aria-expanded", "true");
      if (header) header.classList.add("nav-locked");
      lock.on();
      var firstLink = mobileNav.querySelector("a, button");
      if (firstLink) firstLink.focus();
    }
    function closeMobileNav(returnFocus) {
      if (!navOpen) return;
      navOpen = false;
      mobileNav.classList.remove("is-open");
      mobileNav.setAttribute("aria-hidden", "true");
      hamburger.setAttribute("aria-expanded", "false");
      if (header) header.classList.remove("nav-locked");
      lock.off();
      if (returnFocus !== false) hamburger.focus();
    }
    hamburger.addEventListener("click", function () {
      navOpen ? closeMobileNav() : openMobileNav();
    });
    if (mobileNavClose) mobileNavClose.addEventListener("click", function () { closeMobileNav(); });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeMobileNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (!navOpen) return;
      if (e.key === "Escape") { closeMobileNav(); return; }
      trap(mobileNav, e);
    });
    /* Resizing to desktop while the drawer is open must not leave the
       page scroll-locked. */
    window.addEventListener("resize", function () {
      if (navOpen && window.innerWidth >= 980) closeMobileNav(false);
    });
  }

  /* ====================================================== SCROLL REVEALS */
  var revealEls = document.querySelectorAll(".reveal-up, .reveal-fade, .reveal-stagger");
  /* Progressive enhancement: content is visible in CSS until this point.
     If this script fails to load, no section is left as an empty gap. */
  document.documentElement.classList.add("motion-ready");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ====================================================== HSCROLL */
  document.querySelectorAll("[data-hscroll]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrap = btn.closest(".hscroll-wrap");
      var track = wrap && wrap.querySelector(".hscroll");
      if (!track) return;
      var amount = track.clientWidth * 0.8;
      track.scrollBy({
        left: btn.dataset.hscroll === "next" ? amount : -amount,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  });

  /* ====================================================== GALLERY + LIGHTBOX
     One component, used by both Store Concepts and the Photo Library.
     Each gallery is its own set — Next from the last concept rendering
     wraps back to the first concept rendering, it does not fall into the
     photo library.

     The two galleries carry DIFFERENT metadata, on purpose:
       data-kind="Concept rendering"  → shown under concept renderings
       (omitted)                      → the Photo Library shows a caption
                                        only. The words "Concept
                                        rendering" must never appear over
                                        real photography. */
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lbImg = lightbox.querySelector("[data-lightbox-img]");
    var lbCap = lightbox.querySelector("[data-lightbox-cap]");
    var lbKind = lightbox.querySelector("[data-lightbox-kind]");
    var lbCount = lightbox.querySelector("[data-lightbox-count]");
    var lbClose = lightbox.querySelector("[data-lightbox-close]");
    var lbPrev = lightbox.querySelector("[data-lightbox-prev]");
    var lbNext = lightbox.querySelector("[data-lightbox-next]");

    var activeSet = [];
    var current = -1;
    var lastFocused = null;
    var isOpen = false;

    function show(index) {
      if (!activeSet.length) return;
      current = (index + activeSet.length) % activeSet.length;
      var el = activeSet[current];
      var img = el.querySelector("img");
      lbImg.setAttribute("src", el.getAttribute("data-full") || img.getAttribute("src"));
      lbImg.alt = img.getAttribute("alt") || "";
      lbCap.textContent = el.getAttribute("data-caption") || img.getAttribute("alt") || "";
      lbKind.textContent = el.getAttribute("data-kind") || "";
      lbCount.textContent = (current + 1) + " / " + activeSet.length;
      var single = activeSet.length < 2;
      lbPrev.hidden = single;
      lbNext.hidden = single;
    }

    function open(set, index, trigger) {
      activeSet = set;
      /* Remember the thumbnail itself rather than document.activeElement:
         a pointer click does not always move focus to the button, and
         focus has to come back to the exact thumbnail on close. */
      lastFocused = trigger || document.activeElement;
      show(index);
      isOpen = true;
      lightbox.classList.add("is-open");
      lightbox.removeAttribute("aria-hidden");
      lock.on();
      lbClose.focus();
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lock.off();
      if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    }

    /* Wire every gallery on the page as its own independent set. */
    document.querySelectorAll("[data-gallery]").forEach(function (gal) {
      var items = Array.prototype.slice.call(gal.querySelectorAll("[data-gallery-item]"));
      items.forEach(function (el, i) {
        el.addEventListener("click", function () {
          /* Only the items currently on screen are navigable — a hidden
             "view more" item should not appear in prev/next. */
          var visible = items.filter(function (it) { return !it.hidden; });
          open(visible, visible.indexOf(el), el);
        });
      });
      /* "View more" expansion. */
      var more = gal.parentNode && gal.parentNode.querySelector("[data-gallery-more]");
      if (more) {
        more.addEventListener("click", function () {
          items.forEach(function (it) { it.hidden = false; });
          more.hidden = true;
          var firstRevealed = items.filter(function (it) { return it.dataset.extra === "true"; })[0];
          if (firstRevealed) firstRevealed.focus();
        });
      }
    });

    lbClose.addEventListener("click", close);
    lbPrev.addEventListener("click", function () { show(current - 1); });
    lbNext.addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!isOpen) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); return; }
      trap(lightbox, e);
    });

    /* Swipe on touch. Horizontal intent only, so a vertical flick to
       dismiss-by-scroll is never read as a page change. */
    var tx = 0, ty = 0, tracking = false;
    lightbox.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tx = e.touches[0].clientX; ty = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (e) {
      if (!tracking || !e.changedTouches.length) return;
      tracking = false;
      var dx = e.changedTouches[0].clientX - tx;
      var dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      show(current + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ====================================================== FC QUICK VIEW */
  var fcOverlay = document.querySelector("[data-fc-overlay]");
  var fcModal = document.querySelector("[data-fc-modal]");
  if (fcOverlay && fcModal) {
    var fcClose = fcModal.querySelector("[data-fc-close]");
    var fcTriggers = document.querySelectorAll("[data-fc-trigger]");
    var fcLastFocused = null;
    var fcOpen = false;

    function openFc() {
      fcLastFocused = document.activeElement;
      fcOpen = true;
      fcOverlay.hidden = false;
      /* force a frame so the transition runs from the hidden state */
      void fcOverlay.offsetWidth;
      fcOverlay.classList.add("is-open");
      fcModal.classList.add("is-open");
      fcModal.removeAttribute("aria-hidden");
      lock.on();
      if (fcClose) fcClose.focus();
    }
    function closeFc() {
      if (!fcOpen) return;
      fcOpen = false;
      fcOverlay.classList.remove("is-open");
      fcModal.classList.remove("is-open");
      fcModal.setAttribute("aria-hidden", "true");
      lock.off();
      window.setTimeout(function () { if (!fcOpen) fcOverlay.hidden = true; }, 320);
      if (fcLastFocused && document.contains(fcLastFocused)) fcLastFocused.focus();
    }
    fcTriggers.forEach(function (t) { t.addEventListener("click", openFc); });
    if (fcClose) fcClose.addEventListener("click", closeFc);
    fcOverlay.addEventListener("click", closeFc);
    /* A link inside the Quick View that jumps to an anchor on this page
       must close the drawer, or the reader lands behind it. */
    fcModal.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", closeFc);
    });
    document.addEventListener("keydown", function (e) {
      if (!fcOpen) return;
      if (e.key === "Escape") { closeFc(); return; }
      trap(fcModal, e);
    });
  }
})();
