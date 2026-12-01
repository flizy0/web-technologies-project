const STORAGE_KEY = "theme";
const root = document.documentElement;
const btn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  if (btn) {
    btn.setAttribute("aria-pressed", String(isDark));
  }
}


applyTheme(localStorage.getItem(STORAGE_KEY) || "light");

if (btn) {
  btn.addEventListener("click", () => {
    const nextTheme = root.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}
