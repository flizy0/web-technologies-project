/* ============================================================
   cart.js — the shopping cart.
   Feature: "Favourites / cart" — an Add button on each card,
   a counter in the header, and the contents kept in localStorage
   so they survive moving between pages.
   Owner: Eldar.
   ============================================================ */

const CART_KEY = 'flexus-cart';
const MIN_QTY = 1;
const MAX_QTY = 9;

/** Reads the saved cart from localStorage. Returns [{ id, qty }]. */
function readCart() {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Keeps a quantity inside 1..9. */
function clampQty(value) {
  const number = Number.parseInt(value, 10);
  if (!Number.isFinite(number)) return MIN_QTY;
  return Math.max(MIN_QTY, Math.min(MAX_QTY, number));
}

/** Saves the cart and refreshes every counter on the page. */
function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartCounters();
}

/** Adds one copy of a book; a book already in the cart gets +1. */
function addToCart(id) {
  const items = readCart();
  const line = items.find((item) => item.id === id);
  if (line) {
    line.qty = clampQty(line.qty + 1);
  } else {
    items.push({ id: id, qty: 1 });
  }
  saveCart(items);
}

function removeFromCart(id) {
  saveCart(readCart().filter((item) => item.id !== id));
}

/** Sets the quantity of one line and returns the value that was actually saved. */
function setCartQty(id, qty) {
  const items = readCart();
  const line = items.find((item) => item.id === id);
  if (!line) return MIN_QTY;
  line.qty = clampQty(qty);
  saveCart(items);
  return line.qty;
}

/** How many books are in the cart in total. */
function cartCount() {
  return readCart().reduce((sum, item) => sum + item.qty, 0);
}

/** The cart joined with the book data from data.js. */
function cartItems() {
  return readCart()
    .map((item) => {
      const book = books.find((entry) => entry.id === item.id);
      return book ? Object.assign({}, book, { qty: item.qty }) : null;
    })
    .filter(Boolean);
}

/** Writes the number of books into every element marked with data-cart-count. */
function updateCartCounters() {
  const count = cartCount();
  document.querySelectorAll('[data-cart-count]').forEach((element) => {
    element.textContent = String(count);
  });
}

/* One listener for the whole document: it also works for cards that
   are created later by catalog.js. Every Add button needs
   class="js-add" and data-id="<book id>". */
document.addEventListener('click', (event) => {
  const button = event.target.closest('.js-add');
  if (!button) return;

  addToCart(Number(button.dataset.id));

  const original = button.textContent;
  button.textContent = 'Added';
  button.disabled = true;
  window.setTimeout(() => {
    button.textContent = original;
    button.disabled = false;
  }, 900);
});

updateCartCounters();
