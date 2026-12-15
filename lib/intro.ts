/** Remembered for the rest of the visit (the browser tab), so the intro plays once. */
export const INTRO_KEY = "intro-seen";

/**
 * Runs in <head> before the page paints. Marks the page so the intro overlay
 * covers it from the first frame, unless it already played this visit or the
 * visitor prefers reduced motion. If the site's JavaScript never arrives, the
 * mark is dropped after a few seconds so the page is never stuck behind it.
 */
export const introInitScript = `(function () {
  try {
    if (sessionStorage.getItem(${JSON.stringify(INTRO_KEY)})) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var root = document.documentElement;
    root.dataset.intro = "play";
    setTimeout(function () {
      if (root.dataset.intro === "play") delete root.dataset.intro;
    }, 6000);
  } catch (e) {}
})();`;
