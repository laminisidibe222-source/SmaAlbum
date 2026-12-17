import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Alert, Field, Spinner } from '../components/ui';
import { ArrowRight, Check } from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Un visiteur en démo doit pouvoir ouvrir son propre compte : seule une vraie session redirige.
  const alreadySignedIn = useRef(Boolean(user && !user.isDemo));

  useEffect(() => {
    if (alreadySignedIn.current && user) navigate('/tableau-de-bord', { replace: true });
  }, [user, navigate]);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (form.password.length < 8) {
      setError('Le mot de passe doit faire au moins 8 caractères.');
      return;
    }
    setBusy(true);
    try {
      await signup({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      navigate('/nouveau', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout quote="Un mariage, une seule adresse pour les photos de tout le monde.">
      <p className="eyebrow">Créer votre compte</p>
      <h1 className="display mt-2 text-[34px] leading-tight">
        Commençons par
        <br />
        le collector.
      </h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        Le compte est gratuit. Le collector s’active après le paiement de 5 000 FCFA.
      </p>

      <form onSubmit={submit} className="mt-7 space-y-3.5">
        {error && <Alert>{error}</Alert>}

        <Field label="Votre nom">
          <input
            className="field"
            autoComplete="name"
            required
            placeholder="Awa Ndiaye"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </Field>

        <Field label="Email">
          <input
            className="field"
            type="email"
            autoComplete="email"
            required
            placeholder="vous@exemple.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </Field>

        <Field label="Mot de passe" hint="8 caractères minimum.">
          <input
            className="field"
            type="password"
            autoComplete="new-password"
            required
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          />
        </Field>

        <button type="submit" className="btn-ink mt-1 w-full py-3.5" disabled={busy}>
          {busy ? <Spinner /> : null}
          {busy ? 'Création…' : 'Créer mon compte'}
          {!busy && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
        {['Aucun abonnement', 'Album privé', 'Prêt en 5 minutes'].map((line) => (
          <span key={line} className="inline-flex items-center gap-1.5 text-[11px] text-muted">
            <Check className="h-3 w-3 text-gold" /> {line}
          </span>
        ))}
      </div>

      <p className="mt-5 text-center text-[12.5px] text-muted">
        Vous avez déjà un compte ?{' '}
        <Link to="/connexion" className="link">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  );
}
