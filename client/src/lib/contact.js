/**
 * Contact details. Set VITE_WHATSAPP_NUMBER (international format, digits only,
 * e.g. 221771234567) on Vercel; without it the WhatsApp button opens a share
 * sheet instead of a direct line.
 */
const raw = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

export const WHATSAPP_NUMBER = raw;
export const EMAIL = 'bonjour@smaalbum.app';

export const WHATSAPP_TEXT =
  'Bonjour SmaAlbum 👋 Je me marie bientôt et j’aimerais comprendre comment fonctionne le collector photo (5 000 FCFA).';

export const whatsappUrl = (text = WHATSAPP_TEXT) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(`${WHATSAPP_TEXT}\n\nhttps://smaalbum.vercel.app`)}`;

export const hasDirectWhatsApp = Boolean(WHATSAPP_NUMBER);

export const phoneLabel = WHATSAPP_NUMBER
  ? `+${WHATSAPP_NUMBER.replace(/^(\d{3})(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5')}`
  : 'WhatsApp';
