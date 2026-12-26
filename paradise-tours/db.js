// ==========================================================
// db.js — Simple PostgreSQL Connection Pool using "pg"
// Works locally (DB_HOST=localhost) AND on Vercel with a
// cloud PostgreSQL URL (DATABASE_URL from Neon / Supabase).
// ==========================================================

require('dotenv').config();
const { Pool } = require('pg');

const useConnectionString = Boolean(process.env.DATABASE_URL);
const useSsl =
  process.env.DB_SSL === 'true' ||
  Boolean(process.env.VERCEL) ||
  (useConnectionString &&
    !process.env.DATABASE_URL.includes('localhost') &&
    !process.env.DATABASE_URL.includes('127.0.0.1'));

const pool = useConnectionString
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: useSsl ? { rejectUnauthorized: false } : false,
    })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 5432),
      database: process.env.DB_NAME || 'paradise_tours',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'Hass0342',
      ssl: useSsl ? { rejectUnauthorized: false } : false,
    });

module.exports = pool;
