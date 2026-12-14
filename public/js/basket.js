/* ============================================================
   basket.js — the basket page and the order calculation.
   Feature: "Calculator" — quantity x price, and the subtotal,
   shipping and total update immediately while you type.
   It reads the cart that cart.js keeps in localStorage.
   Owner: Eldar.
   ============================================================ */

const SHIPPING_COST = 5;
const FREE_SHIPPING_FROM = 75;
const CURRENCY = '$';

/** The books that came from the server, used to fill in title, price and cover. */
let shopBooks = [];

/** The cart joined with the book data from the server. */
function cartItems() {
  return readCart()
    .map((item) => {
      const book = shopBooks.find((entry) => entry.id === item.id);
      return book ? Object.assign({}, book, { qty: item.qty }) : null;
    })
    .filter(Boolean);
}

const cartList = document.getElementById('cart-list');
const basketLayout = document.getElementById('basket-layout');
const basketEmpty = document.getElementById('basket-empty');
const basketCountText = document.getElementById('basket-count-text');
const summaryCount = document.getElementById('summary-count');
const summarySubtotal = document.getElementById('summary-subtotal');
const summaryShipping = document.getElementById('summary-shipping');
const summaryTotal = document.getElementById('summary-total');
const shippingNote = document.getElementById('shipping-note');
const shippingNoteText = document.getElementById('shipping-note-text');

/** 72.48 -> "$72.48" */
function formatMoney(value) {
  return CURRENCY + value.toFixed(2);
}

/** 1 -> "1 book", 4 -> "4 books" */
function booksWord(count) {
  return count === 1 ? '1 book' : count + ' books';
}

/** Builds one row of the basket for a book from data.js. */
function createRow(book) {
  const row = document.createElement('li');
  row.dataset.id = String(book.id);

  const article = document.createElement('article');
  article.className = 'flex flex-col gap-4 p-4 sm:flex-row sm:items-center';

  const cover = document.createElement('img');
  cover.src = book.cover;
  cover.alt = 'Book cover: ' + book.title + ' by ' + book.author;
  cover.className = 'h-28 w-20 shrink-0 rounded-lg object-cover';

  const info = document.createElement('div');
  info.className = 'min-w-0 flex-1';

  const genre = document.createElement('span');
  genre.className = 'text-[11px] font-semibold uppercase tracking-wider text-amber-700';
  genre.textContent = book.genre;

  const title = document.createElement('h2');
  title.className = 'mt-1 font-serif text-base font-semibold text-slate-900';
  title.textContent = book.title;

  const author = document.createElement('p');
  author.className = 'text-sm text-stone-500';
  author.textContent = book.author + ' · ' + book.format;

  const price = document.createElement('p');
  price.className = 'mt-1 text-sm font-semibold text-amber-700';
  price.textContent = formatMoney(book.price);

  info.append(genre, title, author, price);

  const controls = document.createElement('div');
  controls.className = 'flex flex-wrap items-center gap-x-6 gap-y-3 sm:ml-auto';

  const qtyLabel = document.createElement('label');
  qtyLabel.className = 'sr-only';
  qtyLabel.htmlFor = 'qty-' + book.id;
  qtyLabel.textContent = 'Quantity of ' + book.title;

  const qtyInput = document.createElement('input');
  qtyInput.type = 'number';
  qtyInput.id = 'qty-' + book.id;
  qtyInput.min = String(MIN_QTY);
  qtyInput.max = String(MAX_QTY);
  qtyInput.value = String(book.qty);
  qtyInput.dataset.id = String(book.id);
  qtyInput.className = 'field w-20 text-center';

  const lineTotal = document.createElement('span');
  lineTotal.className = 'js-line-total w-20 text-right font-semibold text-slate-900';
  lineTotal.textContent = formatMoney(book.price * book.qty);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'cursor-pointer text-sm text-red-600 transition hover:text-red-700 hover:underline';
  remove.textContent = 'Remove';
  remove.dataset.remove = String(book.id);
  remove.setAttribute('aria-label', 'Remove ' + book.title + ' from the basket');

  controls.append(qtyLabel, qtyInput, lineTotal, remove);
  article.append(cover, info, controls);
  row.append(article);

  return row;
}

/** All the numbers of the order for a list of cart lines. */
function orderTotals(items) {
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;

  return { count: count, subtotal: subtotal, shipping: shipping, total: subtotal + shipping };
}

/** Recalculates the order summary from a list of cart lines. */
function updateSummary(items) {
  const isEmpty = items.length === 0;
  basketLayout.classList.toggle('hidden', isEmpty);
  basketEmpty.classList.toggle('hidden', !isEmpty);

  const totals = orderTotals(items);
  const freeShipping = totals.subtotal >= FREE_SHIPPING_FROM;

  basketCountText.textContent = booksWord(totals.count);
  summaryCount.textContent = '(' + booksWord(totals.count) + ')';
  summarySubtotal.textContent = formatMoney(totals.subtotal);
  summaryShipping.textContent = totals.shipping === 0 ? 'Free' : formatMoney(totals.shipping);
  summaryTotal.textContent = formatMoney(totals.total);

  if (totals.subtotal === 0) {
    shippingNote.classList.add('hidden');
  } else if (freeShipping) {
    shippingNote.classList.remove('hidden');
    shippingNoteText.textContent =
      'Free delivery — your order is over ' + formatMoney(FREE_SHIPPING_FROM) + '.';
  } else {
    shippingNote.classList.remove('hidden');
    shippingNoteText.textContent =
      'Almost there. Add ' + formatMoney(FREE_SHIPPING_FROM - totals.subtotal) +
      ' more and delivery is free.';
  }
}

/** Draws every row of the cart, then the summary. */
function renderBasket() {
  const items = cartItems();

  cartList.replaceChildren();
  items.forEach((book) => cartList.append(createRow(book)));

  updateSummary(items);
}

/** Refreshes one row's line total without redrawing the whole list. */
function updateRowTotal(id) {
  const book = cartItems().find((item) => item.id === id);
  if (!book) return;

  const row = cartList.querySelector('li[data-id="' + id + '"]');
  const lineTotal = row ? row.querySelector('.js-line-total') : null;
  if (lineTotal) {
    lineTotal.textContent = formatMoney(book.price * book.qty);
  }

  updateSummary(cartItems());
}

/** Asks the server for the books, then draws the basket. */
async function loadShopBooks() {
  try {
    const response = await fetch('/api/items');

    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }

    shopBooks = await response.json();
    renderBasket();
  } catch (error) {
    console.error('Could not load the books from the server:', error);

    // without the book data the rows cannot be filled in, so say it honestly
    basketLayout.classList.remove('hidden');
    basketEmpty.classList.add('hidden');

    const message = document.createElement('li');
    message.className = 'p-6 text-sm text-red-600';
    message.textContent = 'Could not load the books from the server. Please try again later.';
    cartList.replaceChildren(message);
  }
}

loadShopBooks();

// 1. typing a new quantity recalculates live
cartList.addEventListener('input', (event) => {
  const input = event.target.closest('input[data-id]');
  if (!input) return;

  const id = Number(input.dataset.id);
  setCartQty(id, input.value);
  updateRowTotal(id);
});

// 2. when the field loses focus it shows the value that was really saved
cartList.addEventListener('change', (event) => {
  const input = event.target.closest('input[data-id]');
  if (!input) return;

  input.value = String(setCartQty(Number(input.dataset.id), input.value));
  updateRowTotal(Number(input.dataset.id));
});

// 3. removing a book redraws the list
cartList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;

  removeFromCart(Number(button.dataset.remove));
  renderBasket();
});
