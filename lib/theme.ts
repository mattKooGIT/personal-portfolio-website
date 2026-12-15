export type Theme = "light" | "dark";

/** Where the visitor's choice is remembered. */
export const THEME_KEY = "theme";

/**
 * Runs in <head> before the page paints, so it never flashes the wrong
 * colours: the saved choice wins, otherwise the device setting.
 */
export const themeInitScript = `(function () {
  try {
    var saved = localStorage.getItem(${JSON.stringify(THEME_KEY)});
    var theme = saved === "light" || saved === "dark"
      ? saved
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();`;
