import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Alert, Field, Spinner } from '../components/ui';
import { ArrowRight } from '../components/Icons';
import { forgotPassword } from '../lib/api';

/**
 * « Mot de passe oublié ». La réponse ne dit jamais si l'adresse existe :
 * sinon l'écran devient un annuaire de clients.
 */
export default function ForgotPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    const trimmed = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed)) return setError('Adresse email invalide.');

    setBusy(true);
    try {
      await forgotPassword(trimmed);
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout quote="Un mariage se prépare des mois. Le lien de votre album, lui, ne doit jamais se perdre.">
      <p className="eyebrow">{sent ? 'Lien envoyé' : 'Compte introuvable'}</p>
      <h1 className="display mt-2 text-[34px] leading-tight">
        {sent ? 'Vérifiez votre boîte.' : 'Mot de passe oublié ?'}
      </h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        {sent
          ? 'Si un compte existe pour cette adresse, un lien vient de partir. Il ne sert qu’une fois et expire dans 45 minutes.'
          : 'Entrez l’adresse de votre compte : nous vous envoyons un lien pour en choisir un nouveau.'}
      </p>

      {error && <div className="mt-5"><Alert>{error}</Alert></div>}

      {sent ? (
        <div className="mt-8 space-y-3">
          <div className="rounded-2xl border border-leaf/25 bg-leaf/[0.08] p-4 text-[12.5px] leading-relaxed text-ink/70">
            Rien après deux minutes ? Regardez les indésirables, puis l’orthographe de{' '}
            <span className="font-semibold text-ink">{email.trim().toLowerCase()}</span>.
          </div>
          <button type="button" onClick={() => setSent(false)} className="btn-ghost w-full justify-center py-3">
            Utiliser une autre adresse
          </button>
          <Link to="/connexion" className="btn-ink w-full justify-center py-3.5">
            Revenir à la connexion
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
          <Field label="Email">
            <input
              className="field"
              type="email"
              autoComplete="email"
              required
              placeholder="vous@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>

          <button type="submit" className="btn-ink mt-2 w-full py-3.5" disabled={busy}>
            {busy ? <Spinner /> : null}
            {busy ? 'Envoi…' : 'Recevoir le lien'}
            {!busy && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-[12.5px] text-muted">
        <Link to="/connexion" className="link">
          ← Revenir à la connexion
        </Link>
      </p>
    </AuthLayout>
  );
}
