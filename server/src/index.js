const fs = require('fs');
const path = require('path');
const app = require('./app');
const config = require('./env');
const { pool } = require('./db');

async function ensureSchema() {
  const file = path.join(__dirname, '..', 'db', 'schema.sql');
  if (!fs.existsSync(file)) return;
  const sql = fs.readFileSync(file, 'utf8');
  await pool.query(sql);
  console.log('[db] schema ready');
}

ensureSchema()
  .catch((err) => console.error('[db] schema error:', err.message))
  .finally(() => {
    app.listen(config.port, () => {
      console.log(`[SmaAlbum] API ready on http://localhost:${config.port} (${config.demoMode ? 'demo payments' : 'SasPay live'})`);
    });
  });
