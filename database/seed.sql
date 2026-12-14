-- Flexus â€” demo data for the database.
-- Run after schema.sql:  psql -U postgres -d flexus -f database/seed.sql
--
-- 30 real books (the same covers the website uses) and two
-- example inquiries, so the admin page is not empty on a fresh install.

INSERT INTO books (title, author, genre, price, cover, format) VALUES
  ('Crime and Punishment', 'Fyodor Dostoevsky', 'Classic', 12.99, 'covers/crime-and-punishment.jpg', 'Paperback'),
  ('Anna Karenina', 'Leo Tolstoy', 'Classic', 14.50, 'covers/anna-karenina.jpg', 'Paperback'),
  ('Don Quixote', 'Miguel de Cervantes', 'Classic', 16.99, 'covers/don-quixote.jpg', 'Hardcover'),
  ('The Odyssey', 'Homer', 'Classic', 11.99, 'covers/the-odyssey.jpg', 'Paperback'),
  ('Madame Bovary', 'Gustave Flaubert', 'Classic', 10.99, 'covers/madame-bovary.jpg', 'Paperback'),
  ('Great Expectations', 'Charles Dickens', 'Classic', 9.99, 'covers/great-expectations.jpg', 'Paperback'),
  ('Dune', 'Frank Herbert', 'Sci-Fi', 15.00, 'covers/dune.jpg', 'Paperback'),
  ('1984', 'George Orwell', 'Sci-Fi', 13.99, 'covers/1984.jpg', 'Paperback'),
  ('Brave New World', 'Aldous Huxley', 'Sci-Fi', 14.99, 'covers/brave-new-world.jpg', 'Paperback'),
  ('The Martian', 'Andy Weir', 'Sci-Fi', 15.99, 'covers/the-martian.jpg', 'Paperback'),
  ('Ender''s Game', 'Orson Scott Card', 'Sci-Fi', 11.50, 'covers/enders-game.jpg', 'Paperback'),
  ('Foundation', 'Isaac Asimov', 'Sci-Fi', 16.00, 'covers/foundation.jpg', 'Paperback'),
  ('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 19.99, 'covers/the-hobbit.jpg', 'Hardcover'),
  ('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', 'Fantasy', 14.99, 'covers/harry-potter-and-the-philosophers-stone.jpg', 'Hardcover'),
  ('The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 18.50, 'covers/the-name-of-the-wind.jpg', 'Paperback'),
  ('A Game of Thrones', 'George R.R. Martin', 'Fantasy', 17.99, 'covers/a-game-of-thrones.jpg', 'Paperback'),
  ('The Way of Kings', 'Brandon Sanderson', 'Fantasy', 21.99, 'covers/the-way-of-kings.jpg', 'Paperback'),
  ('The Lion, the Witch and the Wardrobe', 'C.S. Lewis', 'Fantasy', 12.50, 'covers/the-lion-the-witch-and-the-wardrobe.jpg', 'Paperback'),
  ('Pride and Prejudice', 'Jane Austen', 'Romance', 10.50, 'covers/pride-and-prejudice.jpg', 'Paperback'),
  ('Jane Eyre', 'Charlotte BrontÃ«', 'Romance', 11.00, 'covers/jane-eyre.jpg', 'Paperback'),
  ('Wuthering Heights', 'Emily BrontÃ«', 'Romance', 10.99, 'covers/wuthering-heights.jpg', 'Paperback'),
  ('The Notebook', 'Nicholas Sparks', 'Romance', 13.99, 'covers/the-notebook.jpg', 'Paperback'),
  ('Outlander', 'Diana Gabaldon', 'Romance', 16.50, 'covers/outlander.jpg', 'Paperback'),
  ('Me Before You', 'Jojo Moyes', 'Romance', 14.00, 'covers/me-before-you.jpg', 'Paperback'),
  ('Dracula', 'Bram Stoker', 'Horror', 11.99, 'covers/dracula.jpg', 'Paperback'),
  ('Frankenstein', 'Mary Shelley', 'Horror', 9.99, 'covers/frankenstein.jpg', 'Paperback'),
  ('The Shining', 'Stephen King', 'Horror', 16.99, 'covers/the-shining.jpg', 'Paperback'),
  ('It', 'Stephen King', 'Horror', 19.50, 'covers/it.jpg', 'Hardcover'),
  ('House of Leaves', 'Mark Z. Danielewski', 'Horror', 22.00, 'covers/house-of-leaves.jpg', 'Hardcover'),
  ('Pet Sematary', 'Stephen King', 'Horror', 15.50, 'covers/pet-sematary.jpg', 'Paperback');

-- These four are not part of the 30 catalog cards: they are the books shown in
-- the "Bestsellers" block on the home page and in "You may also like" in the basket.
-- Their ids (31-34) match the data-id attributes of those cards.
INSERT INTO books (title, author, genre, price, cover, format) VALUES
  ('The Alchemist', 'Paulo Coelho', 'Fiction', 9.99, 'covers/the-alchemist.jpg', 'Paperback'),
  ('Atomic Habits', 'James Clear', 'Self-help', 12.50, 'covers/atomic-habits.jpg', 'Paperback'),
  ('Sapiens', 'Yuval Noah Harari', 'Non-fiction', 14.99, 'covers/sapiens.jpg', 'Hardcover'),
  ('The Midnight Library', 'Matt Haig', 'Fiction', 11.99, 'covers/the-midnight-library.jpg', 'Paperback');

INSERT INTO inquiries (first_name, last_name, email, phone, subject, message) VALUES
  ('Aigerim', 'Nurlanova', 'aigerim.n@mail.kz', '+7 (700) 214-55-08', 'reservation',
   'Hello! Could you reserve The Hobbit for me until Saturday? I would like the hardcover edition.'),
  ('Dmitry', 'Sokolov', 'd.sokolov@mail.kz', '+7 (701) 908-11-23', 'membership',
   'Good afternoon. I would like to know how to get a reader card and whether it is free for students.');
