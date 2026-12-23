// iOS 6 for X — toggles the theme classes on <html>.
// Runs at document_start so the page never flashes in X's own theme.
(() => {
  const CLASS = "ios6";
  const DARK_CLASS = "ios6-dark";
  const DEFAULTS = { enabled: true, theme: "light" }; // theme: "light" | "dark" | "auto"
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  let { enabled, theme } = DEFAULTS;

  // Only touch the attribute on a real change: the observer below calls this too.
  const setClass = (name, on) => {
    if (root.classList.contains(name) !== on) root.classList.toggle(name, on);
  };

  const apply = () => {
    const dark = theme === "dark" || (theme === "auto" && systemDark.matches);
    setClass(CLASS, enabled);
    setClass(DARK_CLASS, enabled && dark);
  };

  // Turn on immediately; storage is async, so correct afterwards.
  apply();

  chrome.storage.sync.get(DEFAULTS, (items) => {
    enabled = items.enabled !== false;
    theme = items.theme;
    apply();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    if ("enabled" in changes) enabled = changes.enabled.newValue !== false;
    if ("theme" in changes) theme = changes.theme.newValue ?? DEFAULTS.theme;
    apply();
  });

  systemDark.addEventListener("change", apply);

  // X rewrites <html> attributes while booting/navigating; keep our classes in place.
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ["class"] });

  // Blue cell-selection flash on a plain click of a timeline cell.
  // Skipped when the click ends a text selection or lands on something interactive.
  const INTERACTIVE = "a[href], button, [role='button'], [role='link'], video, img, input, textarea, [contenteditable='true']";
  document.addEventListener(
    "click",
    (e) => {
      if (!enabled || e.button !== 0) return;
      const cell = e.target.closest?.("main [role='article']");
      if (!cell) return;
      const hit = e.target.closest(INTERACTIVE);
      if (hit && cell.contains(hit) && hit !== cell) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim()) return;
      cell.classList.add("ios6-selected");
      setTimeout(() => cell.classList.remove("ios6-selected"), 350);
    },
    true
  );
})();
