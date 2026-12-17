/**
 * Compte de démonstration SmaAlbum.
 *
 * Un visiteur entre dans la démo sans mot de passe : le serveur ouvre la session
 * du compte marqué `is_demo`, qui est en lecture seule (voir `blockDemo` dans app.js).
 * Le contenu (collector terminé + photos) est posé par `server/seed-demo.js`.
 */
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { q } = require('./db');

const DEMO_EMAIL = 'demo@smaalbum.sn';
const DEMO_NAME = 'Awa & Lamine';
const DEMO_SLUG_DONE = 'demo-awa-lamine';
const DEMO_SLUG_PENDING = 'demo-fatou-moussa';

/** L'utilisateur tel que le client le voit — jamais de hash, jamais de token. */
const publicUser = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  isDemo: !!row.is_demo,
});

/**
 * Retourne le compte démo, en le créant s'il manque (sans collector ni photo :
 * c'est le rôle du script de seed). Le mot de passe est aléatoire et n'est
 * jamais communiqué — seule la route /api/auth/demo peut ouvrir cette session.
 */
async function ensureDemoUser() {
  const existing = await q(
    `select id, name, email, password_changed_at, is_demo
       from users where is_demo = true or email = $1 limit 1`,
    [DEMO_EMAIL],
  );
  if (existing.rows.length) {
    const row = existing.rows[0];
    if (!row.is_demo) await q('update users set is_demo = true where id = $1', [row.id]);
    return { ...row, is_demo: true };
  }

  const hash = await bcrypt.hash(crypto.randomBytes(24).toString('hex'), 10);
  await q(
    `insert into users (name, email, password_hash, is_demo) values ($1, $2, $3, true)
     on conflict do nothing`,
    [DEMO_NAME, DEMO_EMAIL, hash],
  );
  const created = await q(
    `select id, name, email, password_changed_at, is_demo
       from users where is_demo = true or email = $1 limit 1`,
    [DEMO_EMAIL],
  );
  return created.rows[0];
}

module.exports = {
  DEMO_EMAIL,
  DEMO_NAME,
  DEMO_SLUG_DONE,
  DEMO_SLUG_PENDING,
  publicUser,
  ensureDemoUser,
};
