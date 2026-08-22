/**
 * MATCHA TIMES — shared site behaviour.
 * Vanilla JS, no external dependencies or licensed third-party code.
 * Respects prefers-reduced-motion throughout.
 */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Sticky header shadow ---------------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const setScrolled = () => {
      header.dataset.scrolled = window.scrollY > 8 ? "true" : "false";
    };
    setScrolled();
    window.addEventListener("scroll", setScrolled, { passive: true });
  }

  /* ---------------- Mobile nav ---------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navPrimary = document.querySelector(".nav-primary");
  const navScrim = document.querySelector(".nav-scrim");
  if (navToggle && navPrimary) {
    const closeNav = () => {
      navPrimary.dataset.open = "false";
      navScrim && (navScrim.dataset.open = "false");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    const openNav = () => {
      navPrimary.dataset.open = "true";
      navScrim && (navScrim.dataset.open = "true");
      navToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    navToggle.addEventListener("click", () => {
      const isOpen = navPrimary.dataset.open === "true";
      isOpen ? closeNav() : openNav();
    });
    navScrim && navScrim.addEventListener("click", closeNav);
    navPrimary.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navPrimary.dataset.open === "true") closeNav();
    });
    // If the viewport is resized past the mobile breakpoint while the
    // drawer is open (e.g. rotating a tablet, or a desktop dev-tools
    // resize), the drawer's own media query stops applying but the
    // JS-driven state (body scroll lock, aria-expanded) would
    // otherwise be left stuck open with no visible way to close it.
    const mobileNavQuery = window.matchMedia("(max-width: 900px)");
    const resetIfDesktop = () => {
      if (!mobileNavQuery.matches && navPrimary.dataset.open === "true") closeNav();
    };
    window.addEventListener("resize", resetIfDesktop);
  }

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- Mood finder (Home) ---------------- */
  const finder = document.querySelector("[data-finder]");
  if (finder) {
    const buttons = finder.querySelectorAll(".mood-btn");
    const result = finder.querySelector(".finder-result");
    const resultImg = result ? result.querySelector("img") : null;
    const resultTitle = result ? result.querySelector("h3") : null;
    const resultDesc = result ? result.querySelector("p") : null;
    const resultLink = result ? result.querySelector("a") : null;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");

        if (result) {
          resultImg.src = btn.dataset.img;
          resultImg.alt = btn.dataset.imgAlt || "";
          resultTitle.textContent = btn.dataset.title;
          resultDesc.textContent = btn.dataset.desc;
          resultLink.href = btn.dataset.href || "menu.html";
          result.hidden = false;
          result.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
        }
      });
    });
  }

  /* ---------------- Menu filter (Menu page) ---------------- */
  const filterBar = document.querySelector("[data-menu-filter]");
  if (filterBar) {
    const chips = filterBar.querySelectorAll(".filter-chip");
    const categories = document.querySelectorAll("[data-category]");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const target = chip.dataset.target;
        chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
        chip.setAttribute("aria-pressed", "true");
        if (target === "all") {
          categories.forEach((cat) => (cat.hidden = false));
        } else {
          categories.forEach((cat) => {
            cat.hidden = cat.dataset.category !== target;
          });
          const el = document.getElementById(target);
          if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        }
      });
    });
  }

  /* ---------------- Gallery lightbox (Gallery page) ---------------- */
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const openers = document.querySelectorAll(".gallery-open");
    const imgEl = lightbox.querySelector("img");
    const capEl = lightbox.querySelector(".lightbox-cap");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");
    const items = Array.from(openers);
    let currentIndex = 0;
    let lastFocused = null;

    const show = (index) => {
      currentIndex = (index + items.length) % items.length;
      const btn = items[currentIndex];
      imgEl.src = btn.dataset.full || btn.querySelector("img").src;
      imgEl.alt = btn.dataset.alt || "";
      capEl.textContent = btn.dataset.caption || "";
    };

    const openLightbox = (index) => {
      lastFocused = document.activeElement;
      show(index);
      lightbox.dataset.open = "true";
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.dataset.open = "false";
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    };

    items.forEach((btn, i) => {
      btn.addEventListener("click", () => openLightbox(i));
    });
    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => show(currentIndex - 1));
    nextBtn.addEventListener("click", () => show(currentIndex + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.dataset.open !== "true") return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") show(currentIndex + 1);
      if (e.key === "ArrowLeft") show(currentIndex - 1);
      if (e.key === "Tab") {
        const focusables = lightbox.querySelectorAll("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------------- Contact tabs ---------------- */
  const tabList = document.querySelector("[data-contact-tabs]");
  if (tabList) {
    const tabs = tabList.querySelectorAll(".contact-tab");
    const topicSelect = document.querySelector('#contact-form select[name="topic"]');
    const topicIntro = document.querySelector("[data-topic-intro]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
        tab.setAttribute("aria-selected", "true");
        if (topicSelect) topicSelect.value = tab.dataset.topicValue || topicSelect.value;
        if (topicIntro) topicIntro.textContent = tab.dataset.topicIntro || "";
      });
    });
  }

  /* ---------------- Contact form ----------------
     Submits to the existing MATCHA TIMES PHPMailer endpoint
     (see form action in contacts.html) — behaviour and field names
     (including the existing "messagge" field) are preserved exactly
     as found on the live site so the backend keeps working unchanged. */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      if (!contactForm.reportValidity()) e.preventDefault();
    });
  }
})();
