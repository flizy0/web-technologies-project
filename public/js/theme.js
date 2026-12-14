/* ============================================================
   theme.js — R2 · light and dark theme, remembered between visits.
   The whole site is switched by the "dark" class on <body>, and the
   visitor's choice is kept in localStorage under "flexus-theme".
   Owner: Alen.
   ============================================================ */

const THEME_KEY = 'flexus-theme';
const themeToggle = document.getElementById('theme-toggle');

/** Reads the saved choice. The light theme is the default. */
function getSavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);

  return saved === 'dark' ? 'dark' : 'light';
}

/** Applies one theme: the class on <body> plus the button labels. */
function applyTheme(theme) {
  const isDark = theme === 'dark';

  document.body.classList.toggle('dark', isDark);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }
}

// 1. on every page load, apply what the visitor picked last time
applyTheme(getSavedTheme());

// 2. the header button flips the theme and saves the new choice
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';

    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}
