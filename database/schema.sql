-- Flexus — bookstore & library
-- Final Assessment · Part 3
--
-- Rebuild the database from nothing:
--   psql -U postgres -d flexus -f database/schema.sql
--   psql -U postgres -d flexus -f database/seed.sql
--
-- Two tables: the books shown as cards, and the inquiries visitors send.

DROP TABLE IF EXISTS inquiries;
DROP TABLE IF EXISTS books;

-- ---------------------------------------------------------------
-- books — one row per card on the catalog page
-- ---------------------------------------------------------------
CREATE TABLE books (
    id         SERIAL PRIMARY KEY,
    title      VARCHAR(200)  NOT NULL,
    author     VARCHAR(120)  NOT NULL,
    genre      VARCHAR(30)   NOT NULL,
    price      NUMERIC(6, 2) NOT NULL CHECK (price > 0),
    cover      VARCHAR(200)  NOT NULL,
    format     VARCHAR(20)   NOT NULL CHECK (format IN ('Paperback', 'Hardcover')),
    created_at TIMESTAMP     NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------
-- inquiries — one row per submitted contact form
-- ---------------------------------------------------------------
CREATE TABLE inquiries (
    id         SERIAL PRIMARY KEY,
    first_name VARCHAR(60)  NOT NULL CHECK (char_length(trim(first_name)) > 0),
    last_name  VARCHAR(60)  NOT NULL CHECK (char_length(trim(last_name)) > 0),
    email      VARCHAR(120) NOT NULL CHECK (email LIKE '%@%.%'),
    phone      VARCHAR(30)  NOT NULL CHECK (char_length(trim(phone)) > 0),
    subject    VARCHAR(40)  NOT NULL CHECK (char_length(trim(subject)) > 0),
    message    TEXT         NOT NULL CHECK (char_length(message) BETWEEN 20 AND 300),
    created_at TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE INDEX books_genre_idx ON books (genre);
CREATE INDEX inquiries_created_idx ON inquiries (created_at DESC);
