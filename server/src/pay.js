/**
 * SasPay checkout — the only place SmaAlbum touches real money.
 * Amounts are XOF (thousands, no cents) and the API key stays server-side.
 */
const crypto = require('crypto');
const config = require('./env');

async function createCheckout({ amount, reference, description, email, name, returnUrl }) {
  const res = await fetch(`${config.saspayBaseUrl.replace(/\/+$/, '')}/checkout-sessions/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.saspayApiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': reference,
    },
    body: JSON.stringify({
      amount: Number(amount).toFixed(2),
      currency: 'XOF',
      country: 'SN',
      description,
      customer_email: email || undefined,
      customer_name: name || 'SmaAlbum',
      return_url: returnUrl,
      metadata: { reference },
    }),
  });

  const payload = await res.json().catch(() => null);
  const url = payload?.data?.checkout_url ?? null;
  const token = payload?.data?.id ?? null;

  if (!res.ok || !url || !token) {
    console.error('[pay] SasPay refused the session:', JSON.stringify(payload));
    throw new Error('Le paiement n’a pas pu être ouvert.');
  }

  return { url, token: String(token) };
}

/** HMAC-SHA256 over `${timestamp}.${rawBody}` with a ±5 minute window. */
function verifyWebhook(rawBody, signature, timestamp) {
  if (!config.saspayWebhookSecret) return false;
  if (!signature || !timestamp) return false;

  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) return false;

  const expected = crypto
    .createHmac('sha256', config.saspayWebhookSecret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Map a SasPay event onto a collector status. */
function eventStatus(event) {
  if (event === 'transaction.success') return 'paid';
  if (event === 'transaction.cancelled') return 'failed';
  if (event === 'transaction.failed') return 'failed';
  return null;
}

/**
 * Reads a checkout session back from SasPay. Used after the redirect so an
 * album can open even before the webhook lands (or when no webhook secret is
 * set on the project).
 */
async function fetchSession(sessionId) {
  const res = await fetch(`${config.saspayBaseUrl.replace(/\/+$/, '')}/checkout-sessions/${sessionId}`, {
    headers: { Authorization: `Bearer ${config.saspayApiKey}` },
  });
  if (!res.ok) throw new Error(`SasPay session ${res.status}`);
  const payload = await res.json().catch(() => null);
  const data = (payload && (payload.data || payload)) || {};
  const state = String(data.status || data.payment_status || data.state || '').toLowerCase();
  return { state, raw: data };
}

module.exports = { createCheckout, verifyWebhook, eventStatus, fetchSession };
