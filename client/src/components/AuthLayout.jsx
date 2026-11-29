import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ArrowLeft, Check, Heart, Lock } from './Icons';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';

export function AuthLayout({ children, quote = 'Chaque photo prise pendant la journée, retrouvée le lendemain.' }) {
  return (
    <div className="min-h-dvh bg-ivory">
      <div className="mx-auto grid min-h-dvh max-w-[1320px] lg:grid-cols-[1.02fr_1fr]">
        {/* Photo side */}
        <aside className="relative hidden overflow-hidden rounded-r-none lg:m-4 lg:block lg:rounded-[28px]">
          <img
            src="/images/auth.jpg"
            alt="Bouquet de la mariée dans une lumière douce"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-[0.18]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#201b16]/92 via-[#201b16]/45 to-[#201b16]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#201b16]/55 via-transparent to-transparent" />

          <div className="relative flex h-full flex-col justify-between p-9">
            <Link to="/" className="inline-flex items-center gap-2 text-[12px] font-medium text-ivory/80 hover:text-ivory">
              <ArrowLeft className="h-4 w-4" /> Retour à l’accueil
            </Link>

            <div className="max-w-[380px]">
              <Heart className="h-6 w-6 text-gold-soft" />
              <p className="display mt-5 text-[30px] leading-[1.15] text-ivory">{quote}</p>
              <div className="mt-7 space-y-2 border-t border-ivory/15 pt-5">
                {['Album privé, accessible par lien', 'Photos compressées mais nettes', 'Paiement unique de 5 000 FCFA'].map((line) => (
                  <p key={line} className="flex items-center gap-2 text-[12px] text-ivory/70">
                    <Check className="h-3.5 w-3.5 text-gold-soft" /> {line}
                  </p>
                ))}
              </div>
            </div>

            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ivory/50">
              <Lock className="h-3.5 w-3.5" /> SmaAlbum · Dakar
            </p>
          </div>
        </aside>

        {/* Form side */}
        <main className="flex flex-col px-5 py-6 sm:px-10 lg:px-14 lg:py-10">
          <div className="flex items-center justify-between lg:hidden">
            <Logo />
            <Link to="/" className="text-[12px] font-medium text-muted hover:text-ink">
              Accueil
            </Link>
          </div>

          <div className="hidden lg:block">
            <Logo />
          </div>

          <div className="mx-auto flex w-full max-w-[392px] flex-1 flex-col justify-center py-10 lg:py-14">{children}</div>

          {hasDirectWhatsApp && (
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="mx-auto mb-3 w-full max-w-[392px] text-[11.5px] font-medium text-[#1f7a4d] underline decoration-[#1f7a4d]/30 underline-offset-4 hover:decoration-[#1f7a4d]"
            >
              Une question avant de payer ? Écrivez-nous sur WhatsApp.
            </a>
          )}
          <p className="mx-auto w-full max-w-[392px] text-[11px] leading-relaxed text-muted">
            En continuant, vous acceptez que vos données soient stockées pour faire fonctionner votre collector.
            Aucune photo n’est publique.
          </p>
        </main>
      </div>
    </div>
  );
}
