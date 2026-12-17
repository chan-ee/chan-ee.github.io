(() => {
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "yuchanlee-theme";
  const current = () => root.dataset.theme || (media.matches ? "dark" : "light");

  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {
    // The system preference is also available without browser storage.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function update() {
      const dark = current() === "dark";
      button.textContent = dark ? "☀" : "◐";
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      themeColor.content = dark ? "#17191e" : "#fcfcfd";
    }

    button.addEventListener("click", () => {
      root.dataset.theme = current() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // The current page stays usable without storage.
      }
      update();
    });
    media.addEventListener?.("change", update);
    update();
    button.hidden = false;
  });
})();
