# Flexus — bookstore & library

Flexus is a small online bookstore and library for a fictional cultural centre in
Albuquerque. Visitors browse a shelf of thirty books, search and filter it by genre,
open a book for details, put titles into a basket, switch the site between a light
and a dark theme, and send an inquiry through the contact form. The books come from a
PostgreSQL database through a small Express API, the inquiries are stored in the same
database, and a separate admin page lists the inquiries and lets a librarian add or
delete books. The site itself is written in plain HTML, Tailwind CSS and vanilla
JavaScript; the server is Node.js with Express and `pg`.

---

## Team and what each member did

| Member | Area | Files |
| ------ | ---- | ----- |
| **Alen** | server skeleton, database connection, secrets, README | `server/index.js`, `server/db.js`, `.env.example`, `.gitignore`, `README.md` |
| **Talgat** | book routes and the catalog page | `server/routes/items.js`, `public/js/catalog.js` |
| **Jamil** | inquiry routes and the contact form | `server/routes/requests.js`, `public/js/contacts.js` |
| **Eldar** | admin page, basket, modal windows, cart | `public/admin.html`, `public/js/admin.js`, `public/js/basket.js`, `public/js/cart.js`, `public/js/modal.js`, `public/js/book-modal.js` |
| **Kamilla** | database schema and demo data, presentation | `database/schema.sql`, `database/seed.sql`, `docs/presentation.pdf` |

Shared work from the earlier midterms (layout, theme, burger menu, back-to-top arrow)
stays in `public/css/input.css`, `public/js/theme.js`, `public/js/common.js`,
`public/js/scroll-top.js` and `public/js/ab.js`.

---

## Fixes from the earlier feedback

The Midterm 1 and Midterm 2 projects were not returned with written feedback, so there
were no listed mistakes to fix.

| Feedback (what was wrong) | What we changed | File(s) |
| ------------------------- | --------------- | ------- |
| No mistakes in the Midterm feedback | — | — |

While preparing the final version we did find and fix three problems of our own; they are
listed here for completeness:

| Problem we found | What we changed | File(s) |
| ---------------- | --------------- | ------- |
| The catalog search called a `simplify()` function that was never defined, so the shelf stayed empty | wrote the function: lower case, accents and punctuation removed | `public/js/catalog.js` |
| `let books` in the catalog clashed with `const books` in `data.js` (`Identifier 'books' has already been declared`) | renamed the variable to `catalogBooks` | `public/js/catalog.js` |
| PostgreSQL returns `NUMERIC` as a string, so `price.toFixed()` broke on the page | price is cast to `float8` in the query | `server/routes/items.js` |

---

## How to run it on a new computer

You need **Node.js 18 or newer** and **PostgreSQL 14 or newer** (both are free).

1. **Get the code**

   ```bash
   git clone https://github.com/flizy0/web-technologies-project.git
   cd web-technologies-project
   ```

2. **Install the packages**

   ```bash
   npm install
   ```

3. **Create the database**

   ```bash
   createdb -U postgres flexus
   ```

   (On Windows `createdb` lives in `C:\Program Files\PostgreSQL\<version>\bin`.
   You can also create an empty database named `flexus` in pgAdmin instead.)

4. **Create the tables and load the demo books**

   ```bash
   psql -U postgres -d flexus -f database/schema.sql
   psql -U postgres -d flexus -f database/seed.sql
   ```

   These two files rebuild everything from nothing: 34 books and 2 example inquiries.

5. **Write your own settings**

   Copy `.env.example` to `.env` and put your PostgreSQL password in it:

   ```
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your-password-here
   DB_NAME=flexus
   ```

   `.env` is in `.gitignore` and is never committed.

6. **Start it**

   ```bash
   npm start
   ```

7. **Open it**

   * the website — <http://localhost:3000>
   * the admin page — <http://localhost:3000/admin.html> (not linked from the menu)

If you change any Tailwind class in the HTML or JavaScript, rebuild the stylesheet with
`npm run build` (or keep `npm run watch` running while you work).

---

## API

Every route answers with JSON and the right status code. Wrong data gets `400` with
`{ "error": "…" }`, an unknown id gets `404`, a broken query gets `500`.

| Method | Route | What it does | Answer |
| ------ | ----- | ------------ | ------ |
| `GET` | `/api/items` | returns all book cards | `200` + array |
| `POST` | `/api/items` | adds a card (admin page); checks title, author, genre, format, price | `201` + the new row, or `400` |
| `DELETE` | `/api/items/:id` | deletes a card (admin page) | `204`, or `404` if there is no such id |
| `POST` | `/api/requests` | saves what a visitor sent with the contact form | `201` + the new row, or `400` |
| `GET` | `/api/requests` | returns all submissions (admin page), newest first | `200` + array |

All SQL with visitor data uses placeholders (`$1`, `$2`, …), so text typed by a visitor
can never become part of the query.

---

## The database

Two tables, created by `database/schema.sql` and filled by `database/seed.sql`.

### `books` — the cards on the catalog page

| Field | Type | Rules | Why |
| ----- | ---- | ----- | --- |
| `id` | `SERIAL` | primary key | automatic number |
| `title` | `VARCHAR(200)` | `NOT NULL` | book title, longer titles still fit |
| `author` | `VARCHAR(120)` | `NOT NULL` | author name |
| `genre` | `VARCHAR(30)` | `NOT NULL` | the genre shown on the card and used by the filter |
| `price` | `NUMERIC(6,2)` | `NOT NULL`, `CHECK (price > 0)` | money with two decimals, never zero or negative |
| `cover` | `VARCHAR(200)` | `NOT NULL` | path to the picture, e.g. `covers/dune.jpg` |
| `format` | `VARCHAR(20)` | `NOT NULL`, `CHECK (format IN ('Paperback','Hardcover'))` | only two real formats |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT NOW()` | when the book was added |

### `inquiries` — what visitors send from the contact form

| Field | Type | Rules | Why |
| ----- | ---- | ----- | --- |
| `id` | `SERIAL` | primary key | automatic number |
| `first_name` | `VARCHAR(60)` | `NOT NULL`, not empty | shorter than the title, a name is never 200 symbols |
| `last_name` | `VARCHAR(60)` | `NOT NULL`, not empty | same |
| `email` | `VARCHAR(120)` | `NOT NULL`, `CHECK (email LIKE '%@%.%')` | must look like an e-mail |
| `phone` | `VARCHAR(30)` | `NOT NULL`, not empty | keeps `+`, spaces and brackets as typed |
| `subject` | `VARCHAR(40)` | `NOT NULL`, not empty | one of the eight subjects of the form |
| `message` | `TEXT` | `NOT NULL`, `CHECK (char_length(message) BETWEEN 20 AND 300)` | long text, the same limits as the form |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT NOW()` | when it was sent, the admin page sorts by it |

---

## Deploy it online, free (Render + Neon)

The project needs a real server and a database, so GitHub Pages is not enough
(it only serves static files). Both services below are free and need no card.

1. **Database — Neon** (<https://neon.tech>)
   * sign in with GitHub → **New project** → copy the connection string
     (`postgresql://…?sslmode=require`);
   * create the tables once, from your computer:

     ```bash
     psql "<Neon connection string>" -f database/schema.sql
     psql "<Neon connection string>" -f database/seed.sql
     ```

2. **Server — Render** (<https://render.com>)
   * sign in with GitHub → **New** → **Web Service** → pick this repository;
   * Runtime **Node**, Build Command `npm install`, Start Command `npm start`,
     Instance type **Free**;
   * **Environment** → add `DATABASE_URL` = the Neon connection string.

3. After the first deploy the site is at `https://<name>.onrender.com`.

The free Render service sleeps after 15 minutes without visitors: the first
request after that takes up to a minute to wake it up.

---

## Project structure

```
.
├── public/                 the website — the only folder the server exposes
│   ├── index.html  catalog.html  about_us.html  contacts.html  basket.html
│   ├── admin.html          not in the public menu
│   ├── css/input.css       Tailwind source; output.css is the built file
│   ├── js/                 common, theme, catalog, cart, basket, modal, contacts, admin…
│   ├── covers/  photos/  library.jpg
├── server/
│   ├── index.js            express, JSON parsing, static files, error handler
│   ├── db.js               one pg pool, settings from .env
│   └── routes/items.js  routes/requests.js
├── database/schema.sql  database/seed.sql
├── docs/presentation.pdf   4–6 slides for the pitch
├── .env.example  .gitignore  package.json  README.md
```

`node_modules/` and `.env` are in `.gitignore` and are not in the repository.
