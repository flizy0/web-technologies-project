const filterForm = document.querySelector('#filter-form');
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const bookList = document.querySelector('#book-list');
const resultsCount = document.querySelector('#results-count');
const emptyMessage = document.querySelector('#empty-state');
const errorMessage = document.querySelector('#load-error');
const cardTemplate = document.querySelector('#book-card-template');

// catalogBooks, not "books": js/data.js already declares a global "books"
let catalogBooks = [];

/** Lowercases the text and drops punctuation and accents,
 *  so the search finds "Ender's game" as "enders game"
 *  and "Brontë" as "bronte". */
function simplify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

//r3
async function loadBooks() {
  resultsCount.textContent = 'Loading…'; //изначально показывает лоадинг

  try {
    const response = await fetch('data/items.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`); //фетч сам ошибки не ловит почти
    }
    catalogBooks = await response.json();
    renderCards();
  } catch (error) {
    // opened as a file:// page the browser blocks fetch, and the JSON may be
    // missing on a fresh clone — in that case the same books come from data.js
    console.warn('Could not load data/items.json, using js/data.js instead:', error);

    const fallback = typeof books === 'undefined' ? [] : books;

    catalogBooks = fallback
      .filter((book) => book.catalog !== false)
      .map((book) => ({
        id: book.id,
        title: book.title,
        author: book.author,
        genre: book.genre,
        price: book.price,
        image: book.cover,
      }));

    if (catalogBooks.length > 0) {
      renderCards();
    } else {
      resultsCount.textContent = '';
      errorMessage.classList.remove('hidden');
    }
  }
}

function getCheckedGenres() {
  const checkboxes = filterForm.querySelectorAll('input[name="genre"]:checked');
  return Array.from(checkboxes).map((checkbox) => checkbox.value); //arrayfrom потому что куэриселектор дает нодлист а у него нет функции map
}

function filterBooks() {
  const genres = getCheckedGenres();
  const query = simplify(searchInput.value.trim()); //trim чтобы не засчитывать скобки

  return catalogBooks.filter((book) => {
    const text = simplify(`${book.title} ${book.author}`);
    return genres.includes(book.genre) && text.includes(query);
  });
}

//sorting с чем то типа компараторов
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

function createCard(book) {
  const card = cardTemplate.content.cloneNode(true); //там в html или css есть шаблон ее копирует типа
  const cover = card.querySelector('[data-field="cover"]');

  cover.src = book.image;
  cover.alt = `Book cover: ${book.title} by ${book.author}`;
  card.querySelector('[data-field="genre"]').textContent = book.genre;
  card.querySelector('[data-field="title"]').textContent = book.title;
  card.querySelector('[data-field="author"]').textContent = book.author;
  card.querySelector('[data-field="price"]').textContent = `${book.price.toFixed(2)}`;

  // the "Add" button belongs to the cart, so it needs the book id
  const addButton = card.querySelector('[data-field="add"]');
  if (addButton) {
    addButton.dataset.id = String(book.id);
    addButton.setAttribute('aria-label', `Add ${book.title} to basket`);
  }

  return card;
}

// показывает только те что мэтчится
function renderCards() {
 
  const visibleBooks = sortBooks(filterBooks());

  bookList.replaceChildren(); // старое удаляет
  visibleBooks.forEach((book) => bookList.append(createCard(book)));

  resultsCount.textContent = `Showing ${visibleBooks.length} of ${catalogBooks.length} books`;
  emptyMessage.classList.toggle('hidden', visibleBooks.length > 0);
}

searchInput.addEventListener('input', renderCards);
sortSelect.addEventListener('change', renderCards);
filterForm.addEventListener('change', renderCards);

filterForm.addEventListener('submit', (event) => event.preventDefault());


filterForm.addEventListener('reset', () => {
  setTimeout(() => {
    searchInput.value = '';
    sortSelect.value = 'default';
    renderCards();
  }, 0);
});

loadBooks();
