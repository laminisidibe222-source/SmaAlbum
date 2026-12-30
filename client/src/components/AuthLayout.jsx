import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ArrowLeft, Check, Heart, Lock } from './Icons';
import { whatsappUrl, hasDirectWhatsApp } from '../lib/contact';

export function AuthLayout({ children, quote = 'Chaque photo prise pendant la journée, retrouvée le lendemain.' }) {
  return (
    <div className="lp-stage lp-auth-stage">
      <div className="lp-sheet lp-auth">
        {/* Photo side */}
        <aside className="lp-auth-photo">
          <img
            src="/images/auth.jpg"
            alt="Bouquet de la mariée dans une lumière douce"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-[0.18]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2d3134]/92 via-[#2d3134]/45 to-[#2d3134]/18" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2d3134]/50 via-transparent to-transparent" />

          <div className="relative flex h-full flex-col justify-between p-9">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#faf8ed]/80 transition-colors hover:text-[#faf8ed]"
            >
              <ArrowLeft className="h-4 w-4" /> Retour à l’accueil
            </Link>

            <div className="max-w-[380px]">
              <Heart className="h-6 w-6 text-[#ffd279]" />
              <p className="lp-quote mt-5 text-[#faf8ed]">{quote}</p>
              <div className="mt-7 space-y-2 border-t border-[#faf8ed]/15 pt-5">
                {['Album privé, accessible par lien', 'Photos compressées mais nettes', 'Paiement unique de 5 000 FCFA'].map(
                  (line) => (
                    <p key={line} className="flex items-center gap-2 text-[12px] text-[#faf8ed]/70">
                      <Check className="h-3.5 w-3.5 text-[#ffd279]" /> {line}
                    </p>
                  ),
                )}
              </div>
            </div>

            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#faf8ed]/50">
              <Lock className="h-3.5 w-3.5" /> SmaAlbum · Dakar
            </p>
          </div>
        </aside>

        {/* Form side */}
        <main className="lp-auth-main">
          <div className="flex items-center justify-between lg:hidden">
            <Logo />
            <Link to="/" className="text-[12px] font-semibold text-[#767f85] transition-colors hover:text-[#2d3134]">
              Accueil
            </Link>
          </div>

          <div className="hidden lg:block">
            <Logo />
          </div>

          <div className="mx-auto flex w-full max-w-[392px] flex-1 flex-col justify-center py-10 max-lg:justify-start lg:py-14">
            {children}
          </div>

          {hasDirectWhatsApp && (
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="mx-auto mb-3 w-full max-w-[392px] text-[11.5px] font-semibold text-[#1f7a4d] underline decoration-[#1f7a4d]/30 underline-offset-4 hover:decoration-[#1f7a4d]"
            >
              Une question avant de payer ? Écrivez-nous sur WhatsApp.
            </a>
          )}
          <p className="mx-auto w-full max-w-[392px] text-[11px] leading-relaxed text-[#9aa4a9]">
            En continuant, vous acceptez que vos données soient stockées pour faire fonctionner votre collector.
            Aucune photo n’est publique.
          </p>
        </main>
      </div>
    </div>
  );
}
