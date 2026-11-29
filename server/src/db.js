const { Pool } = require('pg');
const config = require('./env');

if (!config.databaseUrl) {
  throw new Error('DATABASE_URL is required: SmaAlbum stores every account and photo in Neon.');
}

const pool = new Pool({
  connectionString: config.databaseUrl,
  connectionTimeoutMillis: 8000,
  max: 5,
});

pool.on('error', (err) => console.error('[db] idle client error', err.message));

const q = (text, params) => pool.query(text, params);

module.exports = { pool, q };
