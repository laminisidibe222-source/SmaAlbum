import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Alert, Field, Spinner } from '../components/ui';
import { ArrowRight } from '../components/Icons';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const next = location.state?.from || '/tableau-de-bord';

  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) navigate(next, { replace: true });
  }, [user, navigate, next]);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate(next, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout quote="Les photos arrivent quand on ne les attend pas. SmaAlbum les garde au même endroit.">
      <p className="eyebrow">Content de vous revoir</p>
      <h1 className="display mt-2 text-[34px] leading-tight">Votre collector.</h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        Connectez-vous pour retrouver vos albums et partager le lien avec vos invités.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        {error && <Alert>{error}</Alert>}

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

        <Field label="Mot de passe">
          <input
            className="field"
            type="password"
            autoComplete="current-password"
            required
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          />
        </Field>

        <div className="flex justify-end">
          <Link to="/mot-de-passe-oublie" className="text-[11px] font-semibold text-muted transition-colors hover:text-terra">
            Mot de passe oublié ?
          </Link>
        </div>

        <button type="submit" className="btn-ink mt-2 w-full py-3.5" disabled={busy}>
          {busy ? <Spinner /> : null}
          {busy ? 'Connexion…' : 'Se connecter'}
          {!busy && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <p className="mt-6 text-center text-[12.5px] text-muted">
        Pas encore de collector ?{' '}
        <Link to="/inscription" className="link">
          Créer un compte
        </Link>
      </p>
    </AuthLayout>
  );
}
