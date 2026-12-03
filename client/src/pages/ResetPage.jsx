import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Alert, Field, Spinner } from '../components/ui';
import { ArrowRight } from '../components/Icons';
import { resetPassword } from '../lib/api';

/**
 * Page ouverte depuis l'e-mail. Le jeton ne vit que dans l'URL : il est envoyé
 * une seule fois, le serveur le consomme, puis la session est déjà ouverte.
 */
export default function ResetPage() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!token) return setError('Lien incomplet : rouvrez le lien reçu par email.');
    if (password.length < 8) return setError('Le mot de passe doit faire au moins 8 caractères.');
    if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password))
      return setError('Ajoutez au moins une lettre et un chiffre.');
    if (password !== confirm) return setError('Les deux mots de passe ne sont pas identiques.');

    setBusy(true);
    try {
      await resetPassword(token, password);
      // Le cookie de session est déjà posé : un rechargement suffit pour que le
      // contexte d'authentification reparte de cette session neuve.
      window.location.replace('/tableau-de-bord');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout quote="Un nouveau mot de passe ferme toutes les autres sessions. Vos albums restent là où ils sont.">
      <p className="eyebrow">Récupération</p>
      <h1 className="display mt-2 text-[34px] leading-tight">Nouveau mot de passe.</h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        Choisissez-le long plutôt que compliqué : 8 caractères minimum, et toutes vos sessions ouvertes seront fermées.
      </p>

      {!token && (
        <div className="mt-5">
          <Alert>Lien incomplet : rouvrez le lien reçu par email.</Alert>
        </div>
      )}
      {error && <div className="mt-3"><Alert>{error}</Alert></div>}

      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        <Field label="Nouveau mot de passe" hint="8 caractères minimum, une lettre et un chiffre">
          <input
            className="field"
            type="password"
            autoComplete="new-password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        <Field label="Confirmer le mot de passe">
          <input
            className="field"
            type="password"
            autoComplete="new-password"
            required
            placeholder="••••••••"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </Field>

        <button type="submit" className="btn-ink mt-2 w-full py-3.5" disabled={busy || !token}>
          {busy ? <Spinner /> : null}
          {busy ? 'Enregistrement…' : 'Enregistrer et entrer'}
          {!busy && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <p className="mt-6 text-center text-[12.5px] text-muted">
        <Link to="/connexion" className="link">
          ← Revenir à la connexion
        </Link>
      </p>
    </AuthLayout>
  );
}
