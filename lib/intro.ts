/** Remembered for the rest of the visit (the browser tab), so the intro plays once. */
export const INTRO_KEY = "intro-seen";

/**
 * Runs in <head> before the page paints. Marks the page so the intro overlay
 * covers it from the first frame, unless it already played this visit or the
 * visitor prefers reduced motion. Also hides page content for the moment before
 * the rise animation takes over. If the site's JavaScript never arrives, both are
 * dropped after a few seconds so the page is never stuck hidden.
 */
export const introInitScript = `(function () {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var root = document.documentElement;
    // Page content stays hidden until the rise animation has set it up.
    root.classList.add("rise-pending");
    if (!sessionStorage.getItem(${JSON.stringify(INTRO_KEY)})) root.dataset.intro = "play";
    setTimeout(function () {
      root.classList.remove("rise-pending");
      if (root.dataset.intro === "play") delete root.dataset.intro;
    }, 6000);
  } catch (e) {}
})();`;
