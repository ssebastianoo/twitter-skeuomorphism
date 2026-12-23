const box = document.getElementById("enabled");
const radios = [...document.querySelectorAll("input[name='theme']")];
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

// The popup wears the theme it controls.
const paint = () => {
  const theme = radios.find((r) => r.checked)?.value;
  const dark = theme === "dark" || (theme === "auto" && systemDark.matches);
  document.documentElement.classList.toggle("dark", dark);
  document.getElementById("theme").disabled = !box.checked;
};

chrome.storage.sync.get({ enabled: true, theme: "light" }, ({ enabled, theme }) => {
  box.checked = enabled !== false;
  for (const r of radios) r.checked = r.value === theme;
  paint();
});

box.addEventListener("change", () => {
  chrome.storage.sync.set({ enabled: box.checked });
  paint();
});

for (const r of radios) {
  r.addEventListener("change", () => {
    chrome.storage.sync.set({ theme: r.value });
    paint();
  });
}

systemDark.addEventListener("change", paint);
