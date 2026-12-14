/* ============================================================
   routes/requests.js — what visitors send from the contact form.
   POST /api/requests → 201 + the new row, or 400 { error }
   GET  /api/requests → 200 + array (the admin page)
   ============================================================ */

const express = require('express');
const pool = require('../db');

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_MIN_DIGITS = 10;
const MESSAGE_MIN = 20;
const MESSAGE_MAX = 300;

/** Trims a value; anything that is not a string becomes an empty string. */
function text(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// ---- GET /api/requests — everything visitors sent, newest first ----
router.get('/', async (request, response, next) => {
  try {
    const result = await pool.query(
      `SELECT id, first_name, last_name, email, phone, subject, message, created_at
         FROM inquiries
        ORDER BY created_at DESC, id DESC`
    );
    response.json(result.rows);
  } catch (error) {
    next(error);
  }
});

// ---- POST /api/requests — save one inquiry ----
router.post('/', async (request, response, next) => {
  const body = request.body || {};

  const firstName = text(body.first_name);
  const lastName = text(body.last_name);
  const email = text(body.email);
  const phone = text(body.phone);
  const subject = text(body.subject);
  const message = text(body.message);

  // the browser already checks this, the server checks it again
  if (firstName.length === 0) return response.status(400).json({ error: 'Name is required' });
  if (firstName.length > 60) return response.status(400).json({ error: 'Name is too long (60 symbols)' });
  if (lastName.length === 0) return response.status(400).json({ error: 'Surname is required' });
  if (lastName.length > 60) return response.status(400).json({ error: 'Surname is too long (60 symbols)' });
  if (!EMAIL_PATTERN.test(email)) {
    return response.status(400).json({ error: 'Enter an e-mail like name@mail.kz' });
  }
  if (email.length > 120) return response.status(400).json({ error: 'E-mail is too long (120 symbols)' });
  if (phone.replace(/\D/g, '').length < PHONE_MIN_DIGITS) {
    return response.status(400).json({ error: 'Phone number needs at least 10 digits' });
  }
  if (subject.length === 0) return response.status(400).json({ error: 'Subject is required' });
  if (message.length < MESSAGE_MIN) {
    return response.status(400).json({ error: 'Message must be at least ' + MESSAGE_MIN + ' characters' });
  }
  if (message.length > MESSAGE_MAX) {
    return response.status(400).json({ error: 'Message must be at most ' + MESSAGE_MAX + ' characters' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO inquiries (first_name, last_name, email, phone, subject, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, first_name, last_name, email, phone, subject, message, created_at`,
      [firstName, lastName, email, phone, subject, message]
    );
    response.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
