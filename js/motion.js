/**
 * MATCHA TIMES — V2 motion system.
 * Vanilla JS. No external libraries (see OPEN_SOURCE_REFERENCES.md for
 * the open-source patterns consulted while designing this — none of
 * their code is copied here). Everything is transform/opacity driven
 * and fully inert under prefers-reduced-motion.
 */
(function () {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Scroll progress bar ---- */
  const progress = document.querySelector(".scroll-progress");
  if (progress && !reduced) {
    const update = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const max = h.scrollHeight - h.clientHeight;
      progress.style.width = max > 0 ? `${(scrolled / max) * 100}%` : "0%";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ---- Generic IntersectionObserver reveal for line-reveal / manifesto rows / pin sections ---- */
  const observeAdd = (selector, threshold = 0.3) => {
    const els = document.querySelectorAll(selector);
    if (!els.length) return;
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));
  };
  observeAdd(".line-reveal", 0.6);
  observeAdd(".manifesto-row", 0.5);
  observeAdd(".pin-section", 0.35);

  /* ---- Horizontal scroller controls ---- */
  document.querySelectorAll(".hscroll-wrap").forEach((wrap) => {
    const track = wrap.querySelector(".hscroll");
    const prev = wrap.querySelector('[data-hscroll="prev"]');
    const next = wrap.querySelector('[data-hscroll="next"]');
    if (!track) return;
    const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 28 : 320);
    prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduced ? "auto" : "smooth" }));
    next && next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduced ? "auto" : "smooth" }));
  });

  /* ---- Magnetic buttons (desktop, fine pointer only) ---- */
  if (!reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      const strength = 0.25;
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }
})();
