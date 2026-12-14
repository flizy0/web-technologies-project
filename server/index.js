/* ============================================================
   server/index.js — the Flexus server.
   It answers the five API routes with JSON and also serves the
   website itself from public/, so everything runs on
   http://localhost:3000 with one command: npm start
   ============================================================ */

const path = require('path');
const express = require('express');

require('dotenv').config();

const itemsRoute = require('./routes/items');
const requestsRoute = require('./routes/requests');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// the browser sends JSON in the request body, so req.body must be parsed
app.use(express.json());

// ---------- the five API routes ----------
app.use('/api/items', itemsRoute);
app.use('/api/requests', requestsRoute);

// any other /api/... address is not a page, it is a JSON 404
app.use('/api', (request, response) => {
  response.status(404).json({ error: 'Unknown route' });
});

// ---------- the website ----------
// only public/ is exposed: .env, server/ and database/ stay private
app.use(express.static(path.join(__dirname, '..', 'public')));

// ---------- errors ----------
// a broken query is written to the terminal, the visitor gets a short message
app.use((error, request, response, next) => {
  console.error('Server error:', error.message);
  response.status(500).json({ error: 'Server error, please try again later' });
});

app.listen(PORT, () => {
  console.log(`Flexus is running at http://localhost:${PORT}`);
});
