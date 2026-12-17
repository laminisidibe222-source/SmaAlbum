/**
 * server/seed-demo.js
 *
 * Pose (ou remet à jour) le contenu du compte de démonstration SmaAlbum :
 *
 *   - le compte `demo@smaalbum.sn` (is_demo = true, lecture seule côté API)
 *   - « Mariage Awa & Lamine » : collector TERMINÉ — payé, 10 photos, album public
 *   - « Mariage Fatou & Moussa » : collector en attente — montre le début du parcours
 *
 * Le script est idempotent : on peut le relancer autant de fois que nécessaire.
 *
 *   node --env-file=server/.env server/seed-demo.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

require('./src/env');

const root = path.join(__dirname, '..');
const PHOTO_DIR = path.join(root, 'tools', 'demo-photos');

const DEMO_EMAIL = 'demo@smaalbum.sn';
const DEMO_NAME = 'Awa & Lamine';
const SLUG_DONE = 'demo-awa-lamine';
const SLUG_PENDING = 'demo-fatou-moussa';
const AMOUNT = 5000;

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL manquant. Lance : node --env-file=server/.env server/seed-demo.js');
  process.exit(1);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10000, max: 3 });
const q = (text, params) => pool.query(text, params);

/** Dimensions d'une image lues dans l'en-tête (JPEG ou PNG), sans dépendance. */
function imageSize(buffer) {
  try {
    if (buffer[0] === 0x89 && buffer[1] === 0x50) {
      return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20), mime: 'image/png' };
    }
    let i = 2;
    while (i < buffer.length) {
      if (buffer[i] !== 0xff) { i += 1; continue; }
      const marker = buffer[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: buffer.readUInt16BE(i + 5), width: buffer.readUInt16BE(i + 7), mime: 'image/jpeg' };
      }
      i += 2 + buffer.readUInt16BE(i + 2);
    }
  } catch { /* ignore */ }
  return { width: null, height: null, mime: 'image/jpeg' };
}

async function main() {
  const files = fs.readdirSync(PHOTO_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
  if (!files.length) throw new Error('Aucune photo dans tools/demo-photos');

  // 1. Migration additive (colonne is_demo + index unique partiel)
  await q(fs.readFileSync(path.join(__dirname, 'db', 'demo.sql'), 'utf8'));
  console.log('[seed] migration demo.sql appliquée');

  // 2. Compte de démonstration
  const existing = await q('select id from users where is_demo = true or email = $1 limit 1', [DEMO_EMAIL]);
  let userId;
  if (existing.rows.length) {
    userId = existing.rows[0].id;
    await q('update users set name = $2, is_demo = true where id = $1', [userId, DEMO_NAME]);
    console.log('[seed] compte démo existant :', userId);
  } else {
    const hash = await bcrypt.hash(crypto.randomBytes(24).toString('hex'), 10);
    const { rows } = await q(
      `insert into users (name, email, password_hash, is_demo) values ($1, $2, $3, true) returning id`,
      [DEMO_NAME, DEMO_EMAIL, hash],
    );
    userId = rows[0].id;
    console.log('[seed] compte démo créé :', userId);
  }

  // 3. Collector terminé
  const done = await q(
    `insert into collectors
       (user_id, title, couple_names, event_date, location, note, slug, amount, status, paid_at, provider, created_at, updated_at)
     values ($1, $2, $3, $4, $5, $6, $7, $8, 'paid', now() - interval '28 days', 'demo', now() - interval '40 days', now())
     on conflict (slug) do update set
       user_id = excluded.user_id,
       title = excluded.title,
       couple_names = excluded.couple_names,
       event_date = excluded.event_date,
       location = excluded.location,
       note = excluded.note,
       amount = excluded.amount,
       status = 'paid',
       paid_at = coalesce(collectors.paid_at, excluded.paid_at),
       provider = 'demo',
       updated_at = now()
     returning id`,
    [
      userId,
      'Mariage Awa & Lamine',
      'Awa & Lamine',
      '2026-11-21',
      'Dakar, Sénégal',
      'Merci d’avoir partagé vos photos de cette journée avec nous.',
      SLUG_DONE,
      AMOUNT,
    ],
  );
  const doneId = done.rows[0].id;

  // Photos : on remplace celles du collector terminé par le jeu de démo.
  await q('delete from photos where collector_id = $1', [doneId]);
  for (let i = 0; i < files.length; i += 1) {
    const buffer = fs.readFileSync(path.join(PHOTO_DIR, files[i]));
    const { width, height, mime } = imageSize(buffer);
    const data = `data:${mime};base64,${buffer.toString('base64')}`;
    // Étale les dépôts dans le temps pour que l'ordre de l'album soit stable.
    await q(
      `insert into photos (collector_id, data, mime, bytes, width, height, created_at)
       values ($1, $2, $3, $4, $5, $6, now() - ($7 || ' minutes')::interval)`,
      [doneId, data, mime, buffer.length, width, height, String((files.length - i) * 7)],
    );
  }
  console.log(`[seed] collector terminé : ${SLUG_DONE} — ${files.length} photos`);

  // Paiement associé (historique cohérent)
  await q(
    `insert into payments (collector_id, user_id, amount, currency, status, reference, provider)
     values ($1, $2, $3, 'XOF', 'succeeded', $4, 'demo')
     on conflict (reference) do nothing`,
    [doneId, userId, AMOUNT, 'demo_seed_awa_lamine'],
  );

  // 4. Collector en attente (début du parcours)
  await q(
    `insert into collectors
       (user_id, title, couple_names, event_date, location, note, slug, amount, status, created_at, updated_at)
     values ($1, $2, $3, $4, $5, null, $6, $7, 'pending', now() - interval '1 day', now())
     on conflict (slug) do update set
       user_id = excluded.user_id,
       title = excluded.title,
       couple_names = excluded.couple_names,
       event_date = excluded.event_date,
       location = excluded.location,
       amount = excluded.amount,
       updated_at = now()`,
    [userId, 'Mariage Fatou & Moussa', 'Fatou & Moussa', '2027-02-06', 'Saint-Louis, Sénégal', SLUG_PENDING, AMOUNT],
  );
  console.log(`[seed] collector en attente : ${SLUG_PENDING}`);

  // 5. Récapitulatif
  const summary = await q(
    `select c.slug, c.status, count(p.id)::int as photos
       from collectors c left join photos p on p.collector_id = c.id
      where c.user_id = $1
      group by c.id, c.slug, c.status
      order by c.created_at desc`,
    [userId],
  );
  console.table(summary.rows);
}

main()
  .catch((err) => {
    console.error('[seed] échec :', err && (err.stack || err.message || err));
    process.exitCode = 1;
  })
  .finally(() => pool.end());
