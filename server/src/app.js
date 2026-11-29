const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const config = require('./env');
const { q } = require('./db');
const { createCheckout, verifyWebhook, eventStatus, fetchSession } = require('./pay');

const app = express();
const COOKIE = 'smaalbum_session';

app.use(express.json({ limit: '8mb', verify: (req, _res, buf) => { req.rawBody = buf.toString('utf8'); } }));

/** Tiny cookie reader — the API only ever needs one cookie. */
function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

const signToken = (user) => jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, { expiresIn: '30d' });

function setSession(res, user) {
  res.cookie(COOKIE, signToken(user), {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.nodeEnv === 'production',
    maxAge: 30 * 24 * 3600 * 1000,
  });
}

function currentUser(req) {
  const header = req.headers.authorization;
  const bearer = header && header.startsWith('Bearer ') ? header.slice(7) : null;
  const token = readCookie(req, COOKIE) || bearer;
  if (!token) return null;
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch {
    return null;
  }
}

const requireUser = (req, res, next) => {
  const user = currentUser(req);
  if (!user) return res.status(401).json({ error: 'Connectez-vous pour continuer.' });
  req.user = user;
  next();
};

const slugify = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'album';

const uniqueSlug = async (title) => {
  const base = slugify(title);
  for (let i = 0; i < 12; i += 1) {
    const candidate = i === 0 ? `${base}-${crypto.randomBytes(3).toString('hex')}` : `${base}-${crypto.randomBytes(4).toString('hex')}`;
    const exists = await q('select 1 from collectors where slug = $1', [candidate]);
    if (!exists.rowCount) return candidate;
  }
  return `album-${Date.now()}`;
};

const albumShape = (row) => ({
  id: row.id,
  title: row.title,
  coupleNames: row.couple_names,
  eventDate: row.event_date,
  location: row.location,
  note: row.note,
  slug: row.slug,
  status: row.status,
  amount: row.amount,
  paidAt: row.paid_at,
  createdAt: row.created_at,
  photoCount: Number(row.photo_count ?? 0),
  cover: row.cover ?? null,
});

/* ── auth ─────────────────────────────────────────────────────────── */

app.post('/api/auth/signup', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (name.length < 2) return res.status(400).json({ error: 'Indiquez votre nom.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Adresse email invalide.' });
  if (password.length < 8) return res.status(400).json({ error: 'Le mot de passe doit faire au moins 8 caractères.' });

  const existing = await q('select 1 from users where email = $1', [email]);
  if (existing.rowCount) return res.status(409).json({ error: 'Un compte existe déjà avec cet email.' });

  const hash = await bcrypt.hash(password, 10);
  const { rows } = await q('insert into users (name, email, password_hash) values ($1,$2,$3) returning id, name, email', [name, email, hash]);
  setSession(res, rows[0]);
  res.status(201).json({ user: rows[0] });
});

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const { rows } = await q('select id, name, email, password_hash from users where email = $1', [email]);
  if (!rows.length) return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });

  const ok = await bcrypt.compare(password, rows[0].password_hash);
  if (!ok) return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });

  const user = { id: rows[0].id, name: rows[0].name, email: rows[0].email };
  setSession(res, user);
  res.json({ user });
});

app.post('/api/auth/logout', (_req, res) => {
  res.clearCookie(COOKIE);
  res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  const token = currentUser(req);
  if (!token) return res.json({ user: null });
  res.json({ user: { id: token.sub, email: token.email } });
});

/* ── collectors ───────────────────────────────────────────────────── */

app.get('/api/collectors', requireUser, async (req, res) => {
  const { rows } = await q(
    `select c.*, count(p.id)::int as photo_count,
            (select p2.data from photos p2 where p2.collector_id = c.id order by p2.created_at limit 1) as cover
       from collectors c left join photos p on p.collector_id = c.id
      where c.user_id = $1
      group by c.id
      order by c.created_at desc`,
    [req.user.sub],
  );
  res.json({ collectors: rows.map(albumShape) });
});

app.post('/api/collectors', requireUser, async (req, res) => {
  const title = String(req.body.title || '').trim();
  const coupleNames = String(req.body.coupleNames || '').trim() || null;
  const rawDate = req.body.eventDate ? String(req.body.eventDate).slice(0, 10) : '';
  const eventDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) && Number(rawDate.slice(0, 4)) >= 1950 && Number(rawDate.slice(0, 4)) <= 2100 ? rawDate : null;
  const location = String(req.body.location || '').trim() || null;
  const note = String(req.body.note || '').trim() || null;

  if (title.length < 3) return res.status(400).json({ error: 'Donnez un nom au collector (3 caractères minimum).' });

  const slug = await uniqueSlug(title);
  const { rows } = await q(
    `insert into collectors (user_id, title, couple_names, event_date, location, note, slug, amount, status)
     values ($1,$2,$3,$4,$5,$6,$7,$8,'pending') returning *`,
    [req.user.sub, title, coupleNames, eventDate, location, note, slug, config.priceFcfa],
  );
  res.status(201).json({ collector: albumShape(rows[0]) });
});

app.get('/api/collectors/:id', requireUser, async (req, res) => {
  const { rows } = await q('select * from collectors where id = $1 and user_id = $2', [req.params.id, req.user.sub]);
  if (!rows.length) return res.status(404).json({ error: 'Collector introuvable.' });
  const photos = await q(
    'select id, mime, bytes, width, height, created_at from photos where collector_id = $1 order by created_at desc',
    [req.params.id],
  );
  res.json({ collector: albumShape(rows[0]), photos: photos.rows });
});

app.post('/api/collectors/:id/pay', requireUser, async (req, res) => {
  const { rows } = await q('select * from collectors where id = $1 and user_id = $2', [req.params.id, req.user.sub]);
  if (!rows.length) return res.status(404).json({ error: 'Collector introuvable.' });
  const collector = rows[0];
  if (collector.status === 'paid') return res.status(409).json({ error: 'Ce collector est déjà payé.' });

  const reference = `sma_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  await q(
    `insert into payments (collector_id, user_id, amount, currency, status, reference, provider)
     values ($1,$2,$3,'XOF','pending',$4,'saspay')`,
    [collector.id, req.user.sub, collector.amount, reference],
  );

  if (config.demoMode) {
    await q(`update collectors set provider = 'demo', provider_token = $2, updated_at = now() where id = $1`, [collector.id, reference]);
    return res.json({ demo: true, reference, amount: collector.amount });
  }

  const me = await q('select name, email from users where id = $1', [req.user.sub]);

  try {
    const checkout = await createCheckout({
      amount: collector.amount,
      reference,
      description: `SmaAlbum - ${collector.title}`,
      email: me.rows[0] && me.rows[0].email,
      name: me.rows[0] && me.rows[0].name,
      returnUrl: `${config.clientUrl}/paiement/retour?ref=${reference}`,
    });

    await q(`update collectors set provider = 'saspay', provider_token = $2 where id = $1`, [collector.id, checkout.token]);
    await q(`update payments set status = 'redirected' where reference = $1`, [reference]);
    res.json({ url: checkout.url, reference });
  } catch (error) {
    console.error('[pay] checkout failed', error.message);
    res.status(502).json({ error: 'Le paiement n\u2019a pas pu \u00eatre ouvert. R\u00e9essayez dans un instant.' });
  }
});

/** Explicit demo activation, only when SasPay is not configured. */
app.post('/api/collectors/:id/demo-pay', requireUser, async (req, res) => {
  if (!config.demoMode) return res.status(404).json({ error: 'Indisponible.' });
  const { rowCount } = await q(
    `update collectors set status = 'paid', paid_at = now(), updated_at = now() where id = $1 and user_id = $2 and status = 'pending'`,
    [req.params.id, req.user.sub],
  );
  if (!rowCount) return res.status(404).json({ error: 'Collector introuvable ou déjà payé.' });
  await q(`update payments set status = 'succeeded' where collector_id = $1 and status <> 'succeeded'`, [req.params.id]);
  res.json({ ok: true });
});

/* ── photos ───────────────────────────────────────────────────────── */

app.post('/api/collectors/:id/photos', requireUser, async (req, res) => {
  const { rows } = await q('select * from collectors where id = $1 and user_id = $2', [req.params.id, req.user.sub]);
  if (!rows.length) return res.status(404).json({ error: 'Collector introuvable.' });
  if (rows[0].status !== 'paid') return res.status(402).json({ error: 'Ce collector doit être payé avant de recevoir des photos.' });

  const data = String(req.body.data || '');
  const match = data.match(/^data:(image\/(jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return res.status(400).json({ error: 'Format d’image non reconnu.' });

  const buffer = Buffer.from(match[3], 'base64');
  if (buffer.length > 6 * 1024 * 1024) return res.status(413).json({ error: 'Photo trop lourde (6 Mo maximum).' });

  const count = await q('select count(*)::int as n, coalesce(sum(bytes),0)::bigint as total from photos where collector_id = $1', [req.params.id]);
  if (count.rows[0].n >= config.maxPhotos) {
    return res.status(409).json({ error: `Ce collector a atteint sa limite de ${config.maxPhotos} photos.` });
  }

  const { rows: inserted } = await q(
    `insert into photos (collector_id, data, mime, bytes, width, height)
     values ($1,$2,$3,$4,$5,$6) returning id`,
    [req.params.id, data, match[1], buffer.length, Number(req.body.width) || null, Number(req.body.height) || null],
  );

  res.status(201).json({ id: inserted[0].id, remaining: config.maxPhotos - (count.rows[0].n + 1) });
});

app.get('/api/collectors/:id/photos', requireUser, async (req, res) => {
  const owner = await q('select 1 from collectors where id = $1 and user_id = $2', [req.params.id, req.user.sub]);
  if (!owner.rowCount) return res.status(404).json({ error: 'Collector introuvable.' });
  const { rows } = await q('select id, data, width, height, created_at from photos where collector_id = $1 order by created_at desc', [req.params.id]);
  res.json({ photos: rows });
});

app.delete('/api/collectors/:id/photos/:photoId', requireUser, async (req, res) => {
  const owner = await q('select 1 from collectors where id = $1 and user_id = $2', [req.params.id, req.user.sub]);
  if (!owner.rowCount) return res.status(404).json({ error: 'Collector introuvable.' });
  await q('delete from photos where id = $1 and collector_id = $2', [req.params.photoId, req.params.id]);
  res.json({ ok: true });
});

/* ── public album ─────────────────────────────────────────────────── */

app.get('/api/public/:slug', async (req, res) => {
  const { rows } = await q('select * from collectors where slug = $1', [req.params.slug]);
  if (!rows.length) return res.status(404).json({ error: 'Album introuvable.' });
  const collector = rows[0];
  if (collector.status !== 'paid') return res.status(402).json({ error: 'Cet album n’est pas encore actif.' });
  const photos = await q('select id, data, width, height from photos where collector_id = $1 order by created_at desc', [collector.id]);
  res.json({
    collector: {
      title: collector.title,
      coupleNames: collector.couple_names,
      eventDate: collector.event_date,
      location: collector.location,
      note: collector.note,
    },
    photos: photos.rows,
  });
});

/* ── saspay webhook ───────────────────────────────────────────────── */

app.post('/api/payments/webhook', async (req, res) => {
  const signature = req.get('x-saspay-signature');
  const timestamp = req.get('x-saspay-timestamp');
  if (!verifyWebhook(req.rawBody || '', signature, timestamp)) {
    return res.status(401).json({ error: 'Signature invalide.' });
  }

  let parsed = null;
  try {
    parsed = JSON.parse(req.rawBody || '{}');
  } catch {
    return res.status(400).json({ error: 'JSON illisible.' });
  }

  const event = (parsed && parsed.event) || '';
  const status = eventStatus(event);
  if (!status) return res.json({ received: true, ignored: event });

  const data = (parsed && parsed.data) || {};
  const sessionId = data.checkout_session_id || data.id || null;
  const reference = data.reference || (data.metadata && data.metadata.reference) || null;

  const { rows } = reference
    ? await q('select * from payments where reference = $1', [reference])
    : await q(
        'select p.* from payments p join collectors c on c.id = p.collector_id where c.provider_token = $1 limit 1',
        [sessionId],
      );

  if (!rows.length) return res.json({ received: true, matched: 0 });
  const payment = rows[0];

  await q('update payments set status = $2 where id = $1', [payment.id, status === 'paid' ? 'succeeded' : 'failed']);
  if (status === 'paid') {
    await q("update collectors set status = 'paid', paid_at = now(), updated_at = now() where id = $1", [payment.collector_id]);
  }

  res.json({ received: true, matched: 1 });
});

/** After the SasPay redirect: confirm the session and open the album if paid. */
app.post('/api/payments/reconcile', requireUser, async (req, res) => {
  const reference = String(req.body.reference || '');
  const { rows } = await q(
    'select p.*, c.provider_token from payments p join collectors c on c.id = p.collector_id where p.reference = $1 and p.user_id = $2',
    [reference, req.user.sub],
  );
  if (!rows.length) return res.status(404).json({ error: 'Paiement introuvable.' });

  const payment = rows[0];
  if (payment.status === 'succeeded') return res.json({ status: 'paid' });
  if (config.demoMode || !payment.provider_token) return res.json({ status: 'pending', demo: config.demoMode });

  try {
    const session = await fetchSession(payment.provider_token);
    const paid = ['completed', 'complete', 'paid', 'success', 'succeeded', 'confirmed'].includes(session.state);

    if (paid) {
      await q("update payments set status = 'succeeded' where id = $1", [payment.id]);
      await q("update collectors set status = 'paid', paid_at = now(), updated_at = now() where id = $1", [payment.collector_id]);
      return res.json({ status: 'paid' });
    }

    if (['failed', 'cancelled', 'canceled', 'expired'].includes(session.state)) {
      await q("update payments set status = 'failed' where id = $1", [payment.id]);
      return res.json({ status: 'failed' });
    }

    return res.json({ status: 'pending' });
  } catch (error) {
    console.error('[pay] reconcile failed', error.message);
    return res.json({ status: 'pending' });
  }
});

app.get('/api/health', async (_req, res) => {
  try {
    await q('select 1');
    res.json({ ok: true, db: 'up', demoMode: config.demoMode });
  } catch (error) {
    res.status(503).json({ ok: false, error: error.message });
  }
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Route API inconnue.' }));

// eslint-disable-next-line no-unused-vars
app.use((error, _req, res, _next) => {
  console.error('[api]', error.message);
  res.status(500).json({ error: 'Erreur serveur. Réessayez.' });
});

module.exports = app;
