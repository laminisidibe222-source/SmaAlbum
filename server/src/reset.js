/**
 * Password reset: single-use token, stored as a SHA-256, 45 minutes, plus
 * DB-backed limits. SmaAlbum sessions are JWTs, so `storePassword` also bumps
 * `password_changed_at` — the auth guard refuses any token minted before it.
 */
const crypto = require('crypto');
const { q } = require('./db');

const RESET_TTL_MIN = 45;
const MAX_PER_USER_DAY = 5;
const MAX_PER_IP_HOUR = 8;
const COOLDOWN_SEC = 60;

const hashResetToken = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');

const newResetToken = () => crypto.randomBytes(32).toString('base64url');

const since = (ms) => new Date(Date.now() - ms);

async function recentResetRequests(userId, ip) {
  const day = await q(
    `select count(*)::int as n from password_resets where user_id = $1 and created_at > $2`,
    [userId, since(86_400_000)],
  );
  const minute = await q(
    `select count(*)::int as n from password_resets where user_id = $1 and created_at > $2`,
    [userId, since(COOLDOWN_SEC * 1000)],
  );
  const hour = await q(
    `select count(*)::int as n from password_resets where ip_hash = $1 and created_at > $2`,
    [ip, since(3_600_000)],
  );
  return {
    userDay: day.rows[0]?.n ?? 0,
    userMinute: minute.rows[0]?.n ?? 0,
    ipHour: hour.rows[0]?.n ?? 0,
  };
}

function resetLimitReason(counts) {
  if (!counts) return 'unknown';
  if (counts.userMinute > 0) return 'cooldown';
  if (counts.userDay >= MAX_PER_USER_DAY) return 'user_day';
  if (counts.ipHour >= MAX_PER_IP_HOUR) return 'ip_hour';
  return null;
}

/** Creates a token and returns its clear value — only ever sent by e-mail. */
async function issueResetToken(userId, ip) {
  const token = newResetToken();
  await q(
    `insert into password_resets (id, user_id, token_hash, ip_hash, expires_at)
     values ($1, $2, $3, $4, $5)`,
    [crypto.randomUUID(), userId, hashResetToken(token), ip, new Date(Date.now() + RESET_TTL_MIN * 60_000)],
  );
  return token;
}

/** Consumes a valid token; returns the user id or null. */
async function consumeResetToken(token) {
  const res = await q(
    `update password_resets set used_at = now()
      where token_hash = $1 and used_at is null and expires_at > now()
      returning user_id`,
    [hashResetToken(token)],
  );
  const userId = res.rows[0]?.user_id ?? null;
  if (userId) {
    // A new token invalidates every other open one for that account.
    await q(`update password_resets set used_at = now() where user_id = $1 and used_at is null`, [userId]);
  }
  return userId;
}

/** Writes the new hash and stamps `password_changed_at` to kill old sessions. */
async function storePassword(userId, passwordHash) {
  await q(`update users set password_hash = $2, password_changed_at = now() where id = $1`, [userId, passwordHash]);
}

module.exports = {
  RESET_TTL_MIN,
  consumeResetToken,
  hashResetToken,
  issueResetToken,
  newResetToken,
  recentResetRequests,
  resetLimitReason,
  storePassword,
};
