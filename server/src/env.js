// Local dev reads server/.env; on Vercel the platform injects the same variables.
try {
  require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
} catch {
  /* dotenv is optional in production */
}

const bool = (v) => String(v || '').toLowerCase() === 'true';

module.exports = {
  port: parseInt(process.env.PORT || '5050', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || null,
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  baseUrl: (process.env.BASE_URL || 'http://localhost:5050').replace(/\/+$/, ''),
  clientUrl: (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, ''),
  priceFcfa: parseInt(process.env.PRICE_FCFA || '5000', 10),
  maxPhotos: parseInt(process.env.MAX_PHOTOS || '400', 10),
  saspayApiKey: process.env.SASPAY_API_KEY || null,
  saspayBaseUrl: process.env.SASPAY_BASE_URL || 'https://api.saspay.me/api/v1',
  saspayWebhookSecret: process.env.SASPAY_WEBHOOK_SECRET || null,
  demoMode: bool(process.env.DEMO_MODE) || !process.env.SASPAY_API_KEY,
};
