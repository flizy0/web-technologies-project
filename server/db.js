/* ============================================================
   db.js — one connection pool for the whole server.
   Two ways to connect:
     · DATABASE_URL — one line, used by hosting (Render, Neon, Railway…)
     · DB_HOST / DB_USER / DB_PASSWORD / DB_NAME — local Postgres
   The settings come from .env, which is not in git.
   ============================================================ */

const { Pool } = require('pg');

require('dotenv').config();

/** Local Postgres needs no SSL; any hosted database does. */
function isLocalDatabase(url) {
  return /localhost|127\.0\.0\.1/.test(url);
}

let pool;

if (process.env.DATABASE_URL) {
  // a single connection string, as every hosting gives it
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: isLocalDatabase(process.env.DATABASE_URL) ? false : { rejectUnauthorized: false },
  });
} else {
  pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
}

module.exports = pool;
