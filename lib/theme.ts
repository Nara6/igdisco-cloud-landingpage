export const THEME_KEY = "disco-landing-theme"

export type Theme = "dark" | "light"

// Runs in <head> before the first paint: the stored choice, else the device's mode.
// Storage can be blocked, so reading it has its own try.
export const themeInitScript = `(function () {
  var root = document.documentElement
  var theme = "dark"
  try {
    var stored = null
    try { stored = localStorage.getItem("${THEME_KEY}") } catch (e) {}
    theme = stored === "dark" || stored === "light"
      ? stored
      : matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"
  } catch (e) {}
  root.dataset.theme = theme
  root.dataset.js = "1"
})()`
