// Catalog page
// R3: the book cards are built from data/items.json, with search and genre filter.
// Sort: the cards can be sorted by price, title or author.

const filterForm = document.querySelector('#filter-form');
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const bookList = document.querySelector('#book-list');
const resultsCount = document.querySelector('#results-count');
const emptyMessage = document.querySelector('#empty-state');
const errorMessage = document.querySelector('#load-error');
const cardTemplate = document.querySelector('#book-card-template');

let books = []; // filled by loadBooks()

// ---------- R3: load the books from the JSON file ----------
// Shows "Loading…" while waiting and an error message if something goes wrong.
async function loadBooks() {
  resultsCount.textContent = 'Loading…';

  try {
    const response = await fetch('data/items.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`); // fetch does not fail on 404 by itself
    }
    books = await response.json();
    renderCards();
  } catch (error) {
    console.warn('Could not load the books:', error);
    resultsCount.textContent = '';
    errorMessage.classList.remove('hidden');
  }
}

// ---------- R3: genre filter and search ----------
function getCheckedGenres() {
  const checkboxes = filterForm.querySelectorAll('input[name="genre"]:checked');
  return Array.from(checkboxes).map((checkbox) => checkbox.value);
}

// Lower case, and "ë" becomes "e", so that "bronte" finds "Brontë".
function simplify(text) {
  return text.toLowerCase().replaceAll('ë', 'e');
}

function filterBooks() {
  const genres = getCheckedGenres();
  const query = simplify(searchInput.value.trim());

  return books.filter((book) => {
    const text = simplify(`${book.title} ${book.author}`);
    return genres.includes(book.genre) && text.includes(query);
  });
}

// ---------- Sort: by price, title or author ----------
// "default" keeps the order of the JSON file.
function sortBooks(items) {
  const order = sortSelect.value;

  if (order === 'price-asc') {
    items.sort((a, b) => a.price - b.price);
  } else if (order === 'price-desc') {
    items.sort((a, b) => b.price - a.price);
  } else if (order === 'title-asc') {
    items.sort((a, b) => a.title.localeCompare(b.title));
  } else if (order === 'title-desc') {
    items.sort((a, b) => b.title.localeCompare(a.title));
  } else if (order === 'author-asc') {
    items.sort((a, b) => a.author.localeCompare(b.author));
  }

  return items;
}

// ---------- R3: build the cards ----------
// Copies the card from <template> and puts one book into it.
function createCard(book) {
  const card = cardTemplate.content.cloneNode(true);
  const cover = card.querySelector('[data-field="cover"]');

  cover.src = book.image;
  cover.alt = `Book cover: ${book.title} by ${book.author}`;
  card.querySelector('[data-field="genre"]').textContent = book.genre;
  card.querySelector('[data-field="title"]').textContent = book.title;
  card.querySelector('[data-field="author"]').textContent = book.author;
  card.querySelector('[data-field="price"]').textContent = `$${book.price.toFixed(2)}`;

  return card;
}

// Shows the books that match the filters, in the chosen order.
function renderCards() {
  if (books.length === 0) {
    return; // still loading, or loading failed
  }

  const visibleBooks = sortBooks(filterBooks()); // filter() makes a copy, so books stays unchanged

  bookList.replaceChildren(); // remove the old cards
  visibleBooks.forEach((book) => bookList.append(createCard(book)));

  resultsCount.textContent = `Showing ${visibleBooks.length} of ${books.length} books`;
  emptyMessage.classList.toggle('hidden', visibleBooks.length > 0);
}

// ---------- Events ----------
searchInput.addEventListener('input', renderCards);
sortSelect.addEventListener('change', renderCards);
filterForm.addEventListener('change', renderCards);

// Pressing Enter in the form must not reload the page.
filterForm.addEventListener('submit', (event) => event.preventDefault());

// "Reset filters": this event fires before the checkboxes are restored, so we wait a moment.
filterForm.addEventListener('reset', () => {
  setTimeout(() => {
    searchInput.value = '';
    sortSelect.value = 'default';
    renderCards();
  }, 0);
});

loadBooks();
