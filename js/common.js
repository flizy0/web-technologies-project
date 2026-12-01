/* ============================================================
   common.js — code shared by every page.
   R1 · Burger menu: the button opens and closes the mobile menu.
   Owner: Eldar.
   ============================================================ */

const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

/**
 * Opens or closes the mobile navigation.
 * @param {boolean} isOpen
 */
function setMenuOpen(isOpen) {
  // the .open class is what css/input.css uses to show the menu
  mainNav.classList.toggle('open', isOpen);

  // keep the button and screen readers in sync with the real state
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

if (menuToggle && mainNav) {
  // 1. the button itself
  menuToggle.addEventListener('click', () => {
    setMenuOpen(!mainNav.classList.contains('open'));
  });

  // 2. after choosing a page, the menu closes by itself
  mainNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  // 3. Esc closes the menu as well
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenuOpen(false);
    }
  });
}
