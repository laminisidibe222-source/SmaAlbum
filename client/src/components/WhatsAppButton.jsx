import { useEffect, useState } from 'react';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';

export function WhatsAppGlyph({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.18-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.5.07-.77.37-.27.3-1.02 1-1.02 2.43 0 1.43 1.04 2.82 1.19 3.02.15.2 2.05 3.13 4.96 4.39.69.3 1.24.48 1.66.61.7.22 1.33.19 1.83.12.56-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.45 3.44 1.32 4.94L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm0 17.96h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07.8.82-3-.19-.31a8.12 8.12 0 0 1-1.25-4.3c0-4.5 3.66-8.16 8.17-8.16 2.18 0 4.23.85 5.77 2.39a8.1 8.1 0 0 1 2.39 5.78c0 4.51-3.67 8.17-8.2 8.17Z" />
    </svg>
  );
}

export function WhatsAppButton({
  label = hasDirectWhatsApp ? 'Une question ?' : 'Partager SmaAlbum',
  hint = hasDirectWhatsApp ? 'Réponse en quelques minutes' : 'Envoyez le lien à un futur marié',
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={hasDirectWhatsApp ? 'Écrire à SmaAlbum sur WhatsApp' : 'Partager SmaAlbum sur WhatsApp'}
      className={`group fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full border border-[#1f7a4d]/25 bg-[#0f5132] px-4 py-3 text-ivory shadow-lift transition-all duration-300 hover:bg-[#0c4128] sm:bottom-6 sm:right-6 ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <span className="relative grid h-6 w-6 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
        <span className="relative grid h-6 w-6 place-items-center rounded-full bg-[#25D366] text-[#0f5132]">
          <WhatsAppGlyph className="h-3.5 w-3.5" />
        </span>
      </span>
      <span className="hidden text-left leading-tight sm:block">
        <span className="block text-[12px] font-semibold">{label}</span>
        <span className="block text-[10px] text-ivory/60">{hint}</span>
      </span>
      <span className="text-[12px] font-semibold sm:hidden">WhatsApp</span>
    </a>
  );
}
