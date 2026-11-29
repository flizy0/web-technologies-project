'use strict';

(() => {
  // ---------------------------------------------------------------------------
  // Data
  // ---------------------------------------------------------------------------
  const BOOKS = [
    { id: 'crime-and-punishment', title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', genre: 'Classic', price: 12.99 },
    { id: 'anna-karenina', title: 'Anna Karenina', author: 'Leo Tolstoy', genre: 'Classic', price: 14.50 },
    { id: 'don-quixote', title: 'Don Quixote', author: 'Miguel de Cervantes', genre: 'Classic', price: 16.99 },
    { id: 'the-odyssey', title: 'The Odyssey', author: 'Homer', genre: 'Classic', price: 11.99 },
    { id: 'madame-bovary', title: 'Madame Bovary', author: 'Gustave Flaubert', genre: 'Classic', price: 10.99 },
    { id: 'great-expectations', title: 'Great Expectations', author: 'Charles Dickens', genre: 'Classic', price: 9.99 },

    { id: 'dune', title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', price: 15.00 },
    { id: '1984', title: '1984', author: 'George Orwell', genre: 'Sci-Fi', price: 13.99 },
    { id: 'brave-new-world', title: 'Brave New World', author: 'Aldous Huxley', genre: 'Sci-Fi', price: 14.99 },
    { id: 'the-martian', title: 'The Martian', author: 'Andy Weir', genre: 'Sci-Fi', price: 15.99 },
    { id: 'enders-game', title: "Ender's Game", author: 'Orson Scott Card', genre: 'Sci-Fi', price: 11.50 },
    { id: 'foundation', title: 'Foundation', author: 'Isaac Asimov', genre: 'Sci-Fi', price: 16.00 },

    { id: 'the-hobbit', title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', price: 19.99 },
    { id: 'harry-potter-and-the-philosophers-stone', title: "Harry Potter and the Philosopher's Stone", author: 'J.K. Rowling', genre: 'Fantasy', price: 14.99 },
    { id: 'the-name-of-the-wind', title: 'The Name of the Wind', author: 'Patrick Rothfuss', genre: 'Fantasy', price: 18.50 },
    { id: 'a-game-of-thrones', title: 'A Game of Thrones', author: 'George R.R. Martin', genre: 'Fantasy', price: 17.99 },
    { id: 'the-way-of-kings', title: 'The Way of Kings', author: 'Brandon Sanderson', genre: 'Fantasy', price: 21.99 },
    { id: 'the-lion-the-witch-and-the-wardrobe', title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis', genre: 'Fantasy', price: 12.50 },

    { id: 'pride-and-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance', price: 10.50 },
    { id: 'jane-eyre', title: 'Jane Eyre', author: 'Charlotte Brontë', genre: 'Romance', price: 11.00 },
    { id: 'wuthering-heights', title: 'Wuthering Heights', author: 'Emily Brontë', genre: 'Romance', price: 10.99 },
    { id: 'the-notebook', title: 'The Notebook', author: 'Nicholas Sparks', genre: 'Romance', price: 13.99 },
    { id: 'outlander', title: 'Outlander', author: 'Diana Gabaldon', genre: 'Romance', price: 16.50 },
    { id: 'me-before-you', title: 'Me Before You', author: 'Jojo Moyes', genre: 'Romance', price: 14.00 },

    { id: 'dracula', title: 'Dracula', author: 'Bram Stoker', genre: 'Horror', price: 11.99 },
    { id: 'frankenstein', title: 'Frankenstein', author: 'Mary Shelley', genre: 'Horror', price: 9.99 },
    { id: 'the-shining', title: 'The Shining', author: 'Stephen King', genre: 'Horror', price: 16.99 },
    { id: 'it', title: 'It', author: 'Stephen King', genre: 'Horror', price: 19.50 },
    { id: 'house-of-leaves', title: 'House of Leaves', author: 'Mark Z. Danielewski', genre: 'Horror', price: 22.00 },
    { id: 'pet-sematary', title: 'Pet Sematary', author: 'Stephen King', genre: 'Horror', price: 15.50 },
  ];

  const CART_KEY = 'flexus-basket';
  const ADD_LABEL = 'Add';
  const FEEDBACK_MS = 1200;

  // ---------------------------------------------------------------------------
  // Pure helpers (no DOM access)
  // ---------------------------------------------------------------------------

  // Lower-case and strip diacritics so that "bronte" finds "Brontë".
  const normalize = (str) =>
    str.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

  const formatPrice = (n) => `$${n.toFixed(2)}`;

  const SORTERS = {
    default: null, // keep the order of BOOKS
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'title-asc': (a, b) => a.title.localeCompare(b.title, 'en'),
    'author-asc': (a, b) => a.author.localeCompare(b.author, 'en'),
  };

  // genres: Set of genre names; query: raw search string; sort: key of SORTERS.
  function filterBooks(books, { genres, query, sort }) {
    const q = normalize(query.trim());
    const result = books.filter(
      (book) =>
        genres.has(book.genre) &&
        (q === '' || normalize(`${book.title} ${book.author}`).includes(q))
    );
    const sorter = SORTERS[sort];
    return sorter ? result.sort(sorter) : result; // filter() already made a copy
  }

  // ---------------------------------------------------------------------------
  // Cart (localStorage)
  // ---------------------------------------------------------------------------

  function readCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      return true;
    } catch {
      return false;
    }
  }

  // Returns true if the book was saved to the cart.
  function addToCart(id) {
    const book = BOOKS.find((b) => b.id === id);
    if (!book) return false;

    const cart = readCart();
    const item = cart.find((entry) => entry.id === id);
    if (item) {
      item.qty = (Number(item.qty) || 0) + 1;
    } else {
      cart.push({ id: book.id, title: book.title, author: book.author, price: book.price, qty: 1 });
    }
    return writeCart(cart);
  }

  function cartCount() {
    return readCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  }

  function updateBadge() {
    const total = cartCount();
    for (const badge of document.querySelectorAll('[data-basket-count]')) {
      badge.textContent = String(total);
      badge.classList.toggle('hidden', total === 0);
    }
  }

  // ---------------------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------------------

  const form = document.getElementById('filter-form');
  const search = document.getElementById('search');
  const sort = document.getElementById('sort');
  const list = document.getElementById('book-list');
  const count = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-state');
  const template = document.getElementById('book-card-template');

  function readControls() {
    const genres = new Set(
      Array.from(form.querySelectorAll('input[name="genre"]:checked'), (input) => input.value)
    );
    return { genres, query: search.value, sort: sort.value };
  }

  function render() {
    const books = filterBooks(BOOKS, readControls());
    const fragment = document.createDocumentFragment();

    for (const book of books) {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.id = book.id;
      const cover = card.querySelector('[data-field="cover"]');
      cover.src = `./covers/${book.id}.jpg`; // cover files are named after the book id
      cover.alt = `Book cover: ${book.title} by ${book.author}`;
      card.querySelector('[data-field="genre"]').textContent = book.genre;
      card.querySelector('[data-field="title"]').textContent = book.title;
      card.querySelector('[data-field="author"]').textContent = book.author;
      card.querySelector('[data-field="price"]').textContent = formatPrice(book.price);
      fragment.append(card);
    }

    list.replaceChildren(fragment);
    count.textContent = `Showing ${books.length} of ${BOOKS.length} books`;
    emptyState.classList.toggle('hidden', books.length > 0);
  }

  function flashButton(button, text) {
    clearTimeout(Number(button.dataset.timer));
    button.textContent = text;
    button.dataset.timer = String(
      setTimeout(() => {
        button.textContent = ADD_LABEL;
        delete button.dataset.timer;
      }, FEEDBACK_MS)
    );
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  form.addEventListener('change', render);
  form.addEventListener('submit', (event) => event.preventDefault());
  // "reset" fires before the controls are restored, so wait a tick before reading them.
  form.addEventListener('reset', () => {
    setTimeout(() => {
      search.value = '';
      sort.value = 'default';
      render();
    }, 0);
  });

  search.addEventListener('input', render);
  sort.addEventListener('change', render);

  list.addEventListener('click', (event) => {
    const button = event.target.closest('[data-add]');
    if (!button) return;

    const saved = addToCart(button.closest('li').dataset.id);
    updateBadge();
    flashButton(button, saved ? 'Added ✓' : "Can't save");
  });

  // Keep the counter in sync when the cart changes in another tab.
  window.addEventListener('storage', (event) => {
    if (event.key === CART_KEY || event.key === null) updateBadge();
  });

  render();
  updateBadge();
})();
