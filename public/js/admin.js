/* ============================================================
   admin.js — the admin page (not linked from the site menu).
   Three blocks: visitor submissions, a form to add a book,
   and the list of books with a Delete button each.
   ============================================================ */

const SUBJECT_LABELS = {
  general: 'General question',
  reservation: 'Book reservation',
  delivery: 'Order and delivery',
  membership: 'Library membership',
  events: 'Reading clubs and events',
  children: "Children's department",
  problem: 'Report a problem',
  other: 'Something else',
};

const requestsList = document.getElementById('requests-list');
const requestsCount = document.getElementById('requests-count');
const booksList = document.getElementById('books-list');
const booksCount = document.getElementById('books-count');
const addBookForm = document.getElementById('add-book-form');
const adminMessage = document.getElementById('admin-message');
const reloadButton = document.getElementById('reload-requests');

/** Creates an element with a class and a text, without innerHTML. */
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/** Shows a short status line under the page title. */
function showMessage(text, isError) {
  adminMessage.textContent = text;
  adminMessage.classList.remove('hidden', 'border-green-200', 'bg-green-50', 'text-green-800',
    'border-red-200', 'bg-red-50', 'text-red-800');

  const palette = isError
    ? ['border-red-200', 'bg-red-50', 'text-red-800']
    : ['border-green-200', 'bg-green-50', 'text-green-800'];

  adminMessage.classList.add(...palette);
}

// ---------- block 1: visitor submissions ----------

function renderRequests(requests) {
  requestsList.replaceChildren();
  requestsCount.textContent = requests.length + ' submission(s)';

  if (requests.length === 0) {
    requestsList.append(makeElement('li', 'py-6 text-sm text-stone-500', 'No submissions yet.'));
    return;
  }

  requests.forEach((request) => {
    const item = makeElement('li', 'rounded-xl border border-stone-200 bg-stone-50 p-4');

    const head = makeElement('div', 'flex flex-wrap items-baseline justify-between gap-2');
    head.append(makeElement('strong', 'text-sm font-semibold text-slate-900',
      request.first_name + ' ' + request.last_name));
    head.append(makeElement('span', 'text-xs text-stone-500',
      new Date(request.created_at).toLocaleString('en-GB')));

    const contacts = makeElement('p', 'mt-1 text-xs text-stone-500',
      SUBJECT_LABELS[request.subject] || request.subject);

    const details = makeElement('p', 'mt-1 text-xs text-stone-500',
      request.email + ' · ' + request.phone);

    const message = makeElement('p', 'mt-2 text-sm leading-6 text-stone-700', request.message);

    item.append(head, contacts, details, message);
    requestsList.append(item);
  });
}

async function loadRequests() {
  try {
    const response = await fetch('/api/requests');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    renderRequests(await response.json());
  } catch (error) {
    console.error('Could not load the submissions:', error);
    requestsList.replaceChildren(
      makeElement('li', 'py-6 text-sm text-red-600', 'Could not load the submissions from the server.')
    );
    requestsCount.textContent = '';
  }
}

// ---------- block 2: the books, with Delete ----------

function renderBooks(books) {
  booksList.replaceChildren();
  booksCount.textContent = books.length + ' book(s)';

  if (books.length === 0) {
    booksList.append(makeElement('li', 'py-6 text-sm text-stone-500', 'The shelf is empty.'));
    return;
  }

  books.forEach((book) => {
    const row = makeElement('li', 'flex flex-wrap items-center justify-between gap-3 py-3');

    const info = makeElement('div', 'min-w-0');
    info.append(makeElement('p', 'text-sm font-semibold text-slate-900', book.title));
    info.append(makeElement('p', 'text-xs text-stone-500',
      book.author + ' · ' + book.genre + ' · ' + book.format));

    const right = makeElement('div', 'flex items-center gap-4');
    right.append(makeElement('span', 'text-sm font-semibold text-amber-700', '$' + Number(book.price).toFixed(2)));

    const remove = makeElement('button', 'cursor-pointer text-sm text-red-600 transition hover:text-red-700 hover:underline', 'Delete');
    remove.type = 'button';
    remove.dataset.id = String(book.id);
    remove.setAttribute('aria-label', 'Delete ' + book.title);
    right.append(remove);

    row.append(info, right);
    booksList.append(row);
  });
}

async function loadBooks() {
  try {
    const response = await fetch('/api/items');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    renderBooks(await response.json());
  } catch (error) {
    console.error('Could not load the books:', error);
    booksList.replaceChildren(
      makeElement('li', 'py-6 text-sm text-red-600', 'Could not load the books from the server.')
    );
    booksCount.textContent = '';
  }
}

// delete a book (one listener for the whole list)
booksList.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  const id = button.dataset.id;
  button.disabled = true;

  try {
    const response = await fetch('/api/items/' + id, { method: 'DELETE' });

    if (response.status === 204) {
      showMessage('Book deleted.', false);
    } else {
      const data = await response.json().catch(() => ({}));
      showMessage(data.error || 'Could not delete the book.', true);
    }
  } catch (error) {
    console.error(error);
    showMessage('The server is not answering.', true);
  } finally {
    loadBooks();
    loadRequests();
  }
});

// ---------- block 3: add a book ----------

addBookForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    title: document.getElementById('new-title').value.trim(),
    author: document.getElementById('new-author').value.trim(),
    genre: document.getElementById('new-genre').value,
    format: document.getElementById('new-format').value,
    price: Number(document.getElementById('new-price').value),
    cover: document.getElementById('new-cover').value.trim(),
  };

  const button = addBookForm.querySelector('button[type="submit"]');
  button.disabled = true;

  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (response.status === 201) {
      showMessage('Added "' + data.title + '". It is on the catalog page now.', false);
      addBookForm.reset();
      document.getElementById('new-cover').value = 'covers/the-hobbit.jpg';
      loadBooks();
    } else {
      showMessage(data.error || 'Could not add the book.', true);
    }
  } catch (error) {
    console.error(error);
    showMessage('The server is not answering.', true);
  } finally {
    button.disabled = false;
  }
});

reloadButton.addEventListener('click', () => {
  loadRequests();
  loadBooks();
});

loadRequests();
loadBooks();
