/* ============================================================
   modal.js — the checkout confirmation window.
   Feature: "Modal window" — it opens from the checkout button and
   shows the order total. It closes with the × button, a click
   outside the card and the Esc key.
   ============================================================ */

const checkoutModal = document.getElementById('checkout-modal');
const checkoutOpenButton = document.getElementById('checkout-open');
const checkoutCloseButton = document.getElementById('checkout-close');
const checkoutCancelButton = document.getElementById('checkout-cancel');
const checkoutConfirmButton = document.getElementById('checkout-confirm');
const checkoutDoneButton = document.getElementById('checkout-done-close');
const checkoutView = document.getElementById('checkout-view');
const checkoutDoneView = document.getElementById('checkout-done');
const checkoutTotalText = document.getElementById('checkout-total');
const checkoutCountText = document.getElementById('checkout-count');

/** Remembers which element had focus before the window opened. */
let elementBeforeModal = null;

/** Writes the current order total into the window. */
function refreshCheckoutModal() {
  const totals = orderTotals(cartItems());
  checkoutTotalText.textContent = formatMoney(totals.total);
  checkoutCountText.textContent = booksWord(totals.count);
}

function openCheckoutModal() {
  elementBeforeModal = document.activeElement;
  refreshCheckoutModal();

  // always start from the question, not from the "thank you" view
  checkoutView.classList.remove('hidden');
  checkoutDoneView.classList.add('hidden');

  checkoutModal.classList.add('is-open');
  document.body.classList.add('overflow-hidden');
  checkoutConfirmButton.focus();
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('is-open');
  document.body.classList.remove('overflow-hidden');

  if (elementBeforeModal) {
    elementBeforeModal.focus();
  }
}

if (checkoutModal && checkoutOpenButton) {
  // 1. open
  checkoutOpenButton.addEventListener('click', openCheckoutModal);

  // 2. the × button and the Cancel button
  checkoutCloseButton.addEventListener('click', closeCheckoutModal);
  checkoutCancelButton.addEventListener('click', closeCheckoutModal);

  // 3. a click on the dark area outside the card
  checkoutModal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close-modal]')) {
      closeCheckoutModal();
    }
  });

  // 4. the Esc key — only while the window is open
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && checkoutModal.classList.contains('is-open')) {
      closeCheckoutModal();
    }
  });

  // 5. "Go to payment" — there is no payment system yet,
  //    so the same window switches to a confirmation message
  checkoutConfirmButton.addEventListener('click', () => {
    checkoutView.classList.add('hidden');
    checkoutDoneView.classList.remove('hidden');
    checkoutDoneButton.focus();
  });

  checkoutDoneButton.addEventListener('click', closeCheckoutModal);
}
