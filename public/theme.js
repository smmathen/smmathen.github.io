// Runs before first paint so the page never flashes the wrong theme.
// A separate file because the Content-Security-Policy blocks inline scripts.
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {
    // Storage can be unavailable; fall back to the system setting.
  }
  var dark =
    saved === "dark" ||
    (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", dark ? "#1F1C19" : "#CBBFB0");
})();
