/* ============================================================
   PRANAV DWIVEDI — touch states
   Mobile devices do not have hover, so tap/hold a card, row or
   tile to get the same visual state the desktop hover provides.
   ============================================================ */
(() => {
  const doc = document;
  const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (!coarse) return;

  doc.documentElement.classList.add("is-touch-device");

  const targets = [
    "a", "button",
    ".wk-row", ".nw-row", ".sg-row", ".tile", ".social",
    ".pg-panel", ".ct-card", ".pg-link-card", ".pg-fact",
    ".pg-ledger__row", ".pg-stack__row", ".pg-matrix__cell",
    ".pg-checks li", ".pg-tag-cloud span",
    ".panel", ".panel--img-hoverable", ".ph",
    ".ck-wall__cell", ".ck-knocks li", ".ck-moments figure",
    ".ck-arc__list li", ".ck-honours__list li",
    ".ck-table tbody tr", ".ot-card", ".ot-kit__card",
    ".ot-results__row", ".ot-record-pill", ".ot-cta",
    ".hero__portrait", ".race__cta", ".newsletter__field button"
  ].join(",");

  let activeEl = null;
  const clear = () => {
    if (activeEl) {
      activeEl.classList.remove("is-touch");
      activeEl = null;
    }
  };

  doc.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    const el = event.target.closest(targets);
    if (!el) return;
    clear();
    activeEl = el;
    el.classList.add("is-touch");
  }, { passive: true });

  // When scrolling or moving finger, cancel touch state immediately so colors do not invert while scrolling
  doc.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" && activeEl) {
      clear();
    }
  }, { passive: true });

  doc.addEventListener("pointerup", () => setTimeout(clear, 180), { passive: true });
  doc.addEventListener("pointercancel", clear, { passive: true });
  window.addEventListener("scroll", clear, { passive: true });
})();
