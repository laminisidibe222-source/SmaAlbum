/**
 * Transactional e-mail with no mandatory dependency.
 *
 * The transport picks itself from the environment, in this order:
 *
 *   RESEND_API_KEY  → Resend API   (needs a verified DOMAIN to write to anyone
 *                                   other than your own address)
 *   BREVO_API_KEY   → Brevo API    (accepts a single verified SENDER, so it
 *                                   works without owning a domain)
 *   SMTP_URL        → plain SMTP   (Gmail + app password, etc.)
 *   otherwise       → console      (the message is written to the logs and
 *                                   nothing is sent — local development)
 *
 * MAIL_FROM is required for Resend/Brevo/SMTP, e.g. "SmaAlbum <you@mail.com>".
 */
const crypto = require('crypto');

const FROM = () => process.env.MAIL_FROM || 'SmaAlbum <onboarding@resend.dev>';

function mailTransport() {
  if (process.env.RESEND_API_KEY) return 'resend';
  if (process.env.BREVO_API_KEY) return 'brevo';
  if (process.env.SMTP_URL) return 'smtp';
  return 'console';
}

/** True when the app can actually deliver to a stranger. */
const canSendMail = () => mailTransport() !== 'console';

async function viaResend({ to, subject, text, html }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from: FROM(), to: [to], subject, text, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status} : ${(await res.text()).slice(0, 200)}`);
}

async function viaBrevo({ to, subject, text, html }) {
  const from = FROM();
  const m = /^(.*)<(.+)>$/.exec(from);
  const sender = m
    ? { name: m[1].trim().replace(/^"|"$/g, ''), email: m[2].trim() }
    : { email: from };
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY || '',
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ sender, to: [{ email: to }], subject, textContent: text, htmlContent: html }),
  });
  if (!res.ok) throw new Error(`Brevo ${res.status} : ${(await res.text()).slice(0, 200)}`);
}

async function viaSmtp({ to, subject, text, html }) {
  // Optional: only loaded when SMTP_URL is set, so the dependency is never
  // touched by the Resend/Brevo/console paths.
  const nodemailer = require('nodemailer');
  const transport = nodemailer.createTransport(process.env.SMTP_URL);
  await transport.sendMail({ from: FROM(), to, subject, text, html });
}

async function sendMail(message) {
  const transport = mailTransport();
  if (transport === 'resend') return viaResend(message);
  if (transport === 'brevo') return viaBrevo(message);
  if (transport === 'smtp') return viaSmtp(message);
  console.info(
    `[mail:console] to=${message.to} subject=${JSON.stringify(message.subject)}\n${message.text}`,
  );
}

/** Salted IP fingerprint — never store the raw address. */
function ipHash(req) {
  const raw =
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    (req.socket && req.socket.remoteAddress) ||
    'unknown';
  return crypto.createHash('sha256').update(`${raw}:${process.env.JWT_SECRET || ''}`).digest('hex').slice(0, 32);
}

module.exports = { sendMail, mailTransport, canSendMail, ipHash };
