/**
 * db/init.js
 * One-off script to apply db/schema.sql to the configured Neon database.
 *
 * Safe to run in demo environments: if DATABASE_URL is missing or the
 * connection fails, it exits gracefully without crashing. The running app
 * degrades to in-memory storage on its own.
 */

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const DATABASE_URL = process.env.DATABASE_URL;

async function main() {
  if (!DATABASE_URL) {
    console.warn('[init:db] DATABASE_URL not set — skipping schema migration (demo mode)');
    process.exit(0);
  }

  const schemaPath = path.join(__dirname, 'schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');

  const pool = new Pool({
    connectionString: DATABASE_URL,
    connectionTimeoutMillis: 8000,
  });

  try {
    await pool.query(schema);
    console.log('[init:db] Schema applied successfully to Neon PostgreSQL');
  } catch (err) {
    console.error('[init:db] Failed to apply schema:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();
