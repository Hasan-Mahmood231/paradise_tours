// ==========================================================
// db.js — Simple PostgreSQL Connection Pool using "pg"
// Reads settings safely from the .env file.
// ==========================================================

require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'paradise_tours',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'Hass0342',
});

module.exports = pool;
