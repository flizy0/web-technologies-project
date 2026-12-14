/* ============================================================
   book-modal.js — the book details window on the catalog page.
   Same "Modal window" feature as the checkout window: a click on
   a card opens it, and it closes with the × button, a click
   outside the card and the Esc key.
   Owner: Eldar.
   ============================================================ */

const bookModal = document.getElementById('book-modal');
const bookGrid = document.getElementById('book-list');

const bookModalCover = document.getElementById('book-modal-cover');
const bookModalGenre = document.getElementById('book-modal-genre');
const bookModalTitle = document.getElementById('book-modal-title');
const bookModalAuthor = document.getElementById('book-modal-author');
const bookModalFormat = document.getElementById('book-modal-format');
const bookModalPrice = document.getElementById('book-modal-price');

const bookModalAdd = document.getElementById('book-modal-add');
const bookModalClose = document.getElementById('book-modal-close');
const bookModalCancel = document.getElementById('book-modal-cancel');

/** Remembers where the focus was before the window opened. */
let focusBeforeBookModal = null;

/** Fills the window with one book and shows it. */
function openBookModal(book) {
  focusBeforeBookModal = document.activeElement;

  bookModalCover.src = book.cover;
  bookModalCover.alt = 'Book cover: ' + book.title + ' by ' + book.author;
  bookModalGenre.textContent = book.genre;
  bookModalTitle.textContent = book.title;
  bookModalAuthor.textContent = book.author;
  bookModalFormat.textContent = book.format;
  bookModalPrice.textContent = '$' + book.price.toFixed(2);

  // the button inside the window is a normal cart button
  bookModalAdd.dataset.id = String(book.id);
  bookModalAdd.textContent = 'Add to basket';

  bookModal.classList.add('is-open');
  document.body.classList.add('overflow-hidden');
  bookModalAdd.focus();
}

function closeBookModal() {
  bookModal.classList.remove('is-open');
  document.body.classList.remove('overflow-hidden');

  if (focusBeforeBookModal) {
    focusBeforeBookModal.focus();
  }
}

if (bookModal && bookGrid) {
  // 1. a click anywhere on a card opens the window,
  //    but a click on "Add" belongs to the cart and must not open it
  bookGrid.addEventListener('click', (event) => {
    if (event.target.closest('.js-add')) return;

    const card = event.target.closest('li');
    if (!card) return;

    const addButton = card.querySelector('.js-add');
    const id = addButton ? Number(addButton.dataset.id) : 0;
    const book = catalogBooks.find((entry) => entry.id === id);

    if (book) openBookModal(book);
  });

  // 2. three ways to close it
  bookModalClose.addEventListener('click', closeBookModal);
  bookModalCancel.addEventListener('click', closeBookModal);

  bookModal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close-modal]')) {
      closeBookModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && bookModal.classList.contains('is-open')) {
      closeBookModal();
    }
  });
}
