import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { EMAIL, whatsappUrl, phoneLabel, hasDirectWhatsApp } from '../lib/contact';

export function Footer() {
  return (
    <footer className="border-t border-line/80 bg-[#f4efe6]">
      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[240px] text-[12.5px] leading-relaxed text-muted">
              Le collector photo des mariages. Un lien, vos invités, toutes vos photos au même endroit.
            </p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-muted">Dakar · Sénégal</p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">Produit</p>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-muted">
              <li><a href="#collector" className="hover:text-ink">Le collector</a></li>
              <li><a href="#tarif" className="hover:text-ink">Le tarif</a></li>
              <li><a href="#faq" className="hover:text-ink">Questions</a></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">Compte</p>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-muted">
              <li><Link to="/inscription" className="hover:text-ink">Créer un compte</Link></li>
              <li><Link to="/connexion" className="hover:text-ink">Se connecter</Link></li>
              <li><Link to="/tableau-de-bord" className="hover:text-ink">Mes collecteurs</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">Écrire</p>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-muted">
              <li><a href={`mailto:${EMAIL}`} className="hover:text-ink">{EMAIL}</a></li>
              <li><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hover:text-ink">WhatsApp{hasDirectWhatsApp ? ` · ${phoneLabel}` : ''}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[11.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SmaAlbum. Fait pour les mariages.</p>
          <p>Paiement sécurisé par SasPay · Données hébergées sur Neon</p>
        </div>
      </div>
    </footer>
  );
}
