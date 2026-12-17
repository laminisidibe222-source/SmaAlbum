const { Pool } = require('pg');
const config = require('./env');

if (!config.databaseUrl) {
  throw new Error('DATABASE_URL is required: SmaAlbum stores every account and photo in Neon.');
}

const pool = new Pool({
  connectionString: config.databaseUrl,
  connectionTimeoutMillis: 6000,
  max: 5,
});

pool.on('error', (err) => console.error('[db] idle client error', err.message || err.code || err));

/**
 * Neon tombe parfois sur un mauvais chemin réseau (ETIMEDOUT / ENETUNREACH,
 * groupés dans un AggregateError sans message). Une connexion qui n'a jamais
 * abouti n'a rien envoyé à la base : on peut donc réessayer sans risque.
 */
const TRANSIENT = new Set(['ETIMEDOUT', 'ENETUNREACH', 'EHOSTUNREACH', 'ECONNRESET', 'ECONNREFUSED', 'EPIPE']);

function isTransient(err) {
  if (!err) return false;
  if (err.code && TRANSIENT.has(err.code)) return true;
  if (Array.isArray(err.errors) && err.errors.length) {
    return err.errors.some((e) => e && TRANSIENT.has(e.code));
  }
  return false;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const q = async (text, params) => {
  const attempts = 3;
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await pool.query(text, params);
    } catch (err) {
      lastError = err;
      if (!isTransient(err) || attempt === attempts) break;
      await sleep(250 * attempt);
    }
  }
  if (isTransient(lastError)) {
    console.error('[db] base injoignable apres plusieurs essais:', lastError.code || (lastError.errors && lastError.errors.map((e) => e.code).join(',')) || 'reseau');
  }
  throw lastError;
};

module.exports = { pool, q };
