# Open-source references

No third-party code is copied into this project. All CSS/JS is
hand-written for this site. The motion system was designed after
reviewing the general public approach of a few well-known permissively
licensed projects, for technique/architecture ideas only — no code,
assets, or brand identity were taken from any of them.

| Project | License | What was reviewed | What was actually reused |
|---|---|---|---|
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | MIT | General approach to easing-based smooth scroll and the idea of keeping scroll physics separate from animation triggers. | Nothing copied. This project intentionally does **not** implement hijacked/virtual scrolling (the brief flags scroll-hijacking as an anti-pattern) — native scroll + `scroll-behavior: smooth` + `position: sticky` pinning is used instead, which needed no library. |
| [xedyx123/LUME](https://github.com/xedyx123/LUME) | Repository license unclear at time of review | Skimmed for general editorial layout/motion ideas (image reveal pacing, section rhythm). | Nothing copied — license was not clearly permissive, so no code or markup was reused; only general layout inspiration (large photography, restrained motion) informed independent implementation. |
| [Aiwe83/humble-rose-restaurant](https://github.com/Aiwe83/humble-rose-restaurant) | Repository license unclear at time of review | Skimmed for restaurant/hospitality site information architecture. | Nothing copied — same reasoning as above. |
| MDN Web Docs — IntersectionObserver, `prefers-reduced-motion`, `scroll-snap` | CC-BY-SA (docs, not code) | Reference for correct, accessible API usage. | Implementation pattern only (own code written from the API docs). |

## Techniques implemented independently (no external library)

- **Reveal-on-scroll** — `IntersectionObserver` toggling an `is-visible`
  class; CSS handles the transform/opacity transition. `js/main.js`.
- **Line reveal headlines** — `overflow:hidden` wrapper + inner
  `translateY` transition, triggered the same way. `css/motion.css`,
  `js/motion.js`.
- **Pinned mask-reveal ("The Matcha")** — native `position: sticky` +
  `clip-path` transition, no scroll-jacking library needed. `css/motion.css`.
- **Horizontal snap scroller (Signature Menu)** — native CSS
  `scroll-snap-type` with two button-triggered `scrollBy()` calls for
  keyboard/non-touch users. `css/motion.css`, `js/motion.js`.
- **Magnetic buttons** — `mousemove`-driven `translate()`, gated to
  `(hover: hover) and (pointer: fine)` so touch devices are unaffected.
  `js/motion.js`.
- **Accessible gallery/lightbox pattern** — focus trap, `Escape` to
  close, `role="dialog"` + `aria-modal`, restores focus to the trigger
  on close. Written from the [WAI-ARIA Authoring Practices dialog
  pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) (spec,
  not code) rather than any specific repository.

If a future contributor adds a real dependency (GSAP, Lenis, etc.),
record the license and the files it touches in this document at that
time.
