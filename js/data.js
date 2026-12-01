/* ============================================================
   data.js — the book list, one object per book.
   The catalog (R3) builds its cards from this array,
   and the cart uses it to find a book by id.
   ============================================================ */

const books = [
  // ---------- Classic ----------
  { id: 1, title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', genre: 'Classic', price: 12.99, cover: 'covers/crime-and-punishment.jpg', format: 'Paperback' },
  { id: 2, title: 'Anna Karenina', author: 'Leo Tolstoy', genre: 'Classic', price: 14.50, cover: 'covers/anna-karenina.jpg', format: 'Paperback' },
  { id: 3, title: 'Don Quixote', author: 'Miguel de Cervantes', genre: 'Classic', price: 16.99, cover: 'covers/don-quixote.jpg', format: 'Hardcover' },
  { id: 4, title: 'The Odyssey', author: 'Homer', genre: 'Classic', price: 11.99, cover: 'covers/the-odyssey.jpg', format: 'Paperback' },
  { id: 5, title: 'Madame Bovary', author: 'Gustave Flaubert', genre: 'Classic', price: 10.99, cover: 'covers/madame-bovary.jpg', format: 'Paperback' },
  { id: 6, title: 'Great Expectations', author: 'Charles Dickens', genre: 'Classic', price: 9.99, cover: 'covers/great-expectations.jpg', format: 'Paperback' },

  // ---------- Sci-Fi ----------
  { id: 7, title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', price: 15.00, cover: 'covers/dune.jpg', format: 'Paperback' },
  { id: 8, title: '1984', author: 'George Orwell', genre: 'Sci-Fi', price: 13.99, cover: 'covers/1984.jpg', format: 'Paperback' },
  { id: 9, title: 'Brave New World', author: 'Aldous Huxley', genre: 'Sci-Fi', price: 14.99, cover: 'covers/brave-new-world.jpg', format: 'Paperback' },
  { id: 10, title: 'The Martian', author: 'Andy Weir', genre: 'Sci-Fi', price: 15.99, cover: 'covers/the-martian.jpg', format: 'Paperback' },
  { id: 11, title: "Ender's Game", author: 'Orson Scott Card', genre: 'Sci-Fi', price: 11.50, cover: 'covers/enders-game.jpg', format: 'Paperback' },
  { id: 12, title: 'Foundation', author: 'Isaac Asimov', genre: 'Sci-Fi', price: 16.00, cover: 'covers/foundation.jpg', format: 'Paperback' },

  // ---------- Fantasy ----------
  { id: 13, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', price: 19.99, cover: 'covers/the-hobbit.jpg', format: 'Hardcover' },
  { id: 14, title: "Harry Potter and the Philosopher's Stone", author: 'J.K. Rowling', genre: 'Fantasy', price: 14.99, cover: 'covers/harry-potter-and-the-philosophers-stone.jpg', format: 'Hardcover' },
  { id: 15, title: 'The Name of the Wind', author: 'Patrick Rothfuss', genre: 'Fantasy', price: 18.50, cover: 'covers/the-name-of-the-wind.jpg', format: 'Paperback' },
  { id: 16, title: 'A Game of Thrones', author: 'George R.R. Martin', genre: 'Fantasy', price: 17.99, cover: 'covers/a-game-of-thrones.jpg', format: 'Paperback' },
  { id: 17, title: 'The Way of Kings', author: 'Brandon Sanderson', genre: 'Fantasy', price: 21.99, cover: 'covers/the-way-of-kings.jpg', format: 'Paperback' },
  { id: 18, title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis', genre: 'Fantasy', price: 12.50, cover: 'covers/the-lion-the-witch-and-the-wardrobe.jpg', format: 'Paperback' },

  // ---------- Romance ----------
  { id: 19, title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance', price: 10.50, cover: 'covers/pride-and-prejudice.jpg', format: 'Paperback' },
  { id: 20, title: 'Jane Eyre', author: 'Charlotte Brontë', genre: 'Romance', price: 11.00, cover: 'covers/jane-eyre.jpg', format: 'Paperback' },
  { id: 21, title: 'Wuthering Heights', author: 'Emily Brontë', genre: 'Romance', price: 10.99, cover: 'covers/wuthering-heights.jpg', format: 'Paperback' },
  { id: 22, title: 'The Notebook', author: 'Nicholas Sparks', genre: 'Romance', price: 13.99, cover: 'covers/the-notebook.jpg', format: 'Paperback' },
  { id: 23, title: 'Outlander', author: 'Diana Gabaldon', genre: 'Romance', price: 16.50, cover: 'covers/outlander.jpg', format: 'Paperback' },
  { id: 24, title: 'Me Before You', author: 'Jojo Moyes', genre: 'Romance', price: 14.00, cover: 'covers/me-before-you.jpg', format: 'Paperback' },

  // ---------- Horror ----------
  { id: 25, title: 'Dracula', author: 'Bram Stoker', genre: 'Horror', price: 11.99, cover: 'covers/dracula.jpg', format: 'Paperback' },
  { id: 26, title: 'Frankenstein', author: 'Mary Shelley', genre: 'Horror', price: 9.99, cover: 'covers/frankenstein.jpg', format: 'Paperback' },
  { id: 27, title: 'The Shining', author: 'Stephen King', genre: 'Horror', price: 16.99, cover: 'covers/the-shining.jpg', format: 'Paperback' },
  { id: 28, title: 'It', author: 'Stephen King', genre: 'Horror', price: 19.50, cover: 'covers/it.jpg', format: 'Hardcover' },
  { id: 29, title: 'House of Leaves', author: 'Mark Z. Danielewski', genre: 'Horror', price: 22.00, cover: 'covers/house-of-leaves.jpg', format: 'Hardcover' },
  { id: 30, title: 'Pet Sematary', author: 'Stephen King', genre: 'Horror', price: 15.50, cover: 'covers/pet-sematary.jpg', format: 'Paperback' },

  // ---------- Shown as "bestsellers" and "you may also like" ----------
  // catalog: false — these are not part of the 30 catalog cards.
  { id: 31, title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Classic', price: 9.99, cover: 'covers/the-alchemist.jpg', format: 'Paperback', catalog: false },
  { id: 32, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-help', price: 12.50, cover: 'covers/atomic-habits.jpg', format: 'Paperback', catalog: false },
  { id: 33, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'Non-fiction', price: 14.99, cover: 'covers/sapiens.jpg', format: 'Hardcover', catalog: false },
  { id: 34, title: 'The Midnight Library', author: 'Matt Haig', genre: 'Fiction', price: 11.99, cover: 'covers/the-midnight-library.jpg', format: 'Paperback', catalog: false },
];
