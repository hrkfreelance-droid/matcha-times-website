/* MATCHA TIMES — build.js
   "How MATCHA TIMES works": the four choices a customer actually makes
   at the counter — Matcha, Flavor, Base, Topping — shown rather than
   described.

   The cup is the visual. As each step becomes current the drink changes
   to match it (the flavour genuinely appears in the base of the cup,
   because that is what the brand's own product photography shows) and a
   thin ring travels to the part of the drink the step is about: the lid
   for the topping, the body for the matcha, the base for the flavour.

   Driven by an IntersectionObserver on the steps, so there is no scroll
   maths running on every frame. Each step is also a real button, so the
   whole thing works by tapping and by keyboard without scrolling at
   all. Under prefers-reduced-motion the cup does not swap and the ring
   does not travel; every step is simply legible at once. */

(function () {
  "use strict";

  var root = document.querySelector("[data-build]");
  if (!root) return;

  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-build-step]"));
  var cupA = root.querySelector("[data-build-cup-a]");
  var cupB = root.querySelector("[data-build-cup-b]");
  var focusRing = root.querySelector("[data-build-focus]");
  if (!steps.length || !cupA || !cupB) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var showingA = true;
  var current = -1;

  function setStep(i) {
    if (i === current || i < 0 || i >= steps.length) return;
    current = i;
    var step = steps[i];

    steps.forEach(function (s, n) {
      s.classList.toggle("is-active", n === i);
      s.setAttribute("aria-current", n === i ? "step" : "false");
    });

    /* Swap the cup, cross-fading between two stacked images so there is
       no flash of empty space while the new one decodes. */
    var src = step.getAttribute("data-cup");
    var alt = step.getAttribute("data-cup-alt") || "";
    if (src && !reduceMotion) {
      var incoming = showingA ? cupB : cupA;
      var outgoing = showingA ? cupA : cupB;
      if (incoming.getAttribute("src") !== src) {
        incoming.setAttribute("src", src);
        incoming.setAttribute("alt", alt);
      }
      incoming.classList.remove("is-out");
      outgoing.classList.add("is-out");
      showingA = !showingA;
    }

    /* Move the highlight. Values are percentages of the cup's height:
       the lid sits at the top, the base at the bottom. */
    if (focusRing && !reduceMotion) {
      var top = step.getAttribute("data-focus-top");
      var height = step.getAttribute("data-focus-height");
      if (top && height) {
        focusRing.style.top = top;
        focusRing.style.height = height;
        focusRing.style.opacity = "0.55";
      } else {
        focusRing.style.opacity = "0";
      }
    }
  }

  steps.forEach(function (s, i) {
    s.addEventListener("click", function () { setStep(i); });
    s.addEventListener("focus", function () { setStep(i); });
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    /* No motion: every step reads at full contrast, the cup stays on
       the finished drink, and the ring is not used. */
    steps.forEach(function (s) { s.classList.add("is-active"); });
    if (focusRing) focusRing.style.opacity = "0";
    return;
  }

  setStep(0);

  var io = new IntersectionObserver(function (entries) {
    /* Whichever step is nearest the middle of the viewport wins. */
    var best = null, bestDist = Infinity;
    entries.forEach(function (e) { if (e.isIntersecting) markVisible(e.target, true); else markVisible(e.target, false); });
    steps.forEach(function (s) {
      if (!s.dataset.inview) return;
      var r = s.getBoundingClientRect();
      var d = Math.abs((r.top + r.bottom) / 2 - window.innerHeight * 0.5);
      if (d < bestDist) { bestDist = d; best = s; }
    });
    if (best) setStep(steps.indexOf(best));
  }, { threshold: [0, 0.5, 1], rootMargin: "-25% 0px -25% 0px" });

  function markVisible(el, on) {
    if (on) el.dataset.inview = "1"; else delete el.dataset.inview;
  }

  steps.forEach(function (s) { io.observe(s); });
})();
