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
})();
