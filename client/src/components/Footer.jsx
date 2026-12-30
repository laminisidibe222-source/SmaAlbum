import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { EMAIL, whatsappUrl, phoneLabel, hasDirectWhatsApp } from '../lib/contact';

export function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-grid">
        <div>
          <Logo tone="cream" />
          <p className="lp-footer-text">
            Le collector photo des mariages. Un lien, vos invités, toutes vos photos au même endroit.
          </p>
          <p className="lp-footer-tag">Dakar · Sénégal</p>
        </div>

        <div>
          <p className="lp-footer-head">Produit</p>
          <ul className="lp-footer-list">
            <li><a href="#collector">Le collector</a></li>
            <li><a href="#tarif">Le tarif</a></li>
            <li><a href="#faq">Questions</a></li>
          </ul>
        </div>

        <div>
          <p className="lp-footer-head">Compte</p>
          <ul className="lp-footer-list">
            <li><Link to="/inscription">Créer un compte</Link></li>
            <li><Link to="/connexion">Se connecter</Link></li>
            <li><Link to="/tableau-de-bord">Mes collecteurs</Link></li>
          </ul>
        </div>

        <div>
          <p className="lp-footer-head">Écrire</p>
          <ul className="lp-footer-list">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                WhatsApp{hasDirectWhatsApp ? ` · ${phoneLabel}` : ''}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="lp-footer-bottom">
        <p>© {new Date().getFullYear()} SmaAlbum. Fait pour les mariages.</p>
        <p>Paiement sécurisé par SasPay · Données hébergées sur Neon</p>
      </div>
    </footer>
  );
}
