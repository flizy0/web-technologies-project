/* ============================================================
   scroll-top.js — the "back to top" arrow in the bottom corner.
   Feature: "Scroll-to-top button" — it appears as soon as the
   visitor scrolls down and smoothly returns to the start of the page.
   ============================================================ */

const toTopButton = document.querySelector('.to-top');

// how far down the page has to be scrolled before the arrow shows up
const SHOW_AFTER_PX = 120;

if (toTopButton) {
  /** Shows the arrow when the page is scrolled, hides it at the top. */
  function updateToTopButton() {
    const isScrolled = window.scrollY > SHOW_AFTER_PX;
    toTopButton.classList.toggle('is-visible', isScrolled);
  }

  // 1. every scroll recalculates whether the arrow should be visible
  window.addEventListener('scroll', updateToTopButton);

  // 2. a page opened after a reload may already be scrolled
  updateToTopButton();

  // 3. the click goes back to the very top, smoothly
  toTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
