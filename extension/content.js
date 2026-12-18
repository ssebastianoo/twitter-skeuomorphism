// iOS 6 for X — toggles the theme class on <html>.
// Runs at document_start so the page never flashes in X's own theme.
(() => {
  const CLASS = "ios6";
  const root = document.documentElement;
  let enabled = true;

  const apply = () => {
    if (root.classList.contains(CLASS) !== enabled) root.classList.toggle(CLASS, enabled);
  };

  // Turn on immediately; storage is async, so correct afterwards if disabled.
  apply();

  chrome.storage.sync.get({ enabled: true }, (items) => {
    enabled = items.enabled !== false;
    apply();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && "enabled" in changes) {
      enabled = changes.enabled.newValue !== false;
      apply();
    }
  });

  // X rewrites <html> attributes while booting/navigating; keep our class in place.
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
