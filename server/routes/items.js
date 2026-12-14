/* ============================================================
   routes/items.js — the book cards.
   GET    /api/items      → 200 + array
   POST   /api/items      → 201 + the new row, or 400 { error }
   DELETE /api/items/:id  → 204, or 404 { error }
   ============================================================ */

const express = require('express');
const pool = require('../db');

const router = express.Router();

const GENRES = ['Classic', 'Sci-Fi', 'Fantasy', 'Romance', 'Horror'];
const FORMATS = ['Paperback', 'Hardcover'];
const DEFAULT_COVER = 'covers/the-hobbit.jpg';

/** Trims a value; anything that is not a string becomes an empty string. */
function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// ---- GET /api/items — every card, oldest first ----
router.get('/', async (request, response, next) => {
  try {
    const result = await pool.query(
      `SELECT id, title, author, genre, price::float8 AS price, cover, format
         FROM books
        ORDER BY id`
    );
    response.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// ---- POST /api/items — add a card from the admin page ----
router.post('/', async (request, response, next) => {
  const body = request.body || {};

  const title = text(body.title);
  const author = text(body.author);
  const genre = text(body.genre);
  const format = text(body.format);
  const cover = text(body.cover) || DEFAULT_COVER;
  const price = Number(body.price);

  // the server checks everything again, it does not trust the browser
  if (title.length === 0) return response.status(400).json({ error: 'Title is required' });
  if (title.length > 200) return response.status(400).json({ error: 'Title is too long (200 symbols)' });
  if (author.length === 0) return response.status(400).json({ error: 'Author is required' });
  if (author.length > 120) return response.status(400).json({ error: 'Author is too long (120 symbols)' });
  if (!GENRES.includes(genre)) {
    return response.status(400).json({ error: 'Genre must be one of: ' + GENRES.join(', ') });
  }
  if (!FORMATS.includes(format)) {
    return response.status(400).json({ error: 'Format must be one of: ' + FORMATS.join(', ') });
  }
  if (!Number.isFinite(price) || price <= 0) {
    return response.status(400).json({ error: 'Price must be a positive number' });
  }
  if (price > 9999) return response.status(400).json({ error: 'Price is too big' });

  try {
    const result = await pool.query(
      `INSERT INTO books (title, author, genre, price, cover, format)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, title, author, genre, price::float8 AS price, cover, format`,
      [title, author, genre, price, cover, format]
    );
    response.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// ---- DELETE /api/items/:id — remove one card ----
router.delete('/:id', async (request, response, next) => {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ error: 'id must be a whole positive number' });
  }

  try {
    const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING id', [id]);

    if (result.rowCount === 0) {
      return response.status(404).json({ error: 'Book not found' });
    }

    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
