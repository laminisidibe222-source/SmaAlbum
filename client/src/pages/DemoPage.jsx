import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Alert, Spinner } from '../components/ui';
import { ArrowRight, Shield } from '../components/Icons';
import { useAuth } from '../context/AuthContext';

/**
 * /demo — entre dans le compte de démonstration (lecture seule) et ouvre le
 * tableau de bord. Le contenu vient de server/seed-demo.js : un collector
 * terminé avec ses photos, et un collector en attente.
 */
export default function DemoPage() {
  const { user, ready, loginDemo, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const started = useRef(false);

  const enter = async () => {
    setBusy(true);
    setError('');
    try {
      await loginDemo();
      navigate('/tableau-de-bord', { replace: true });
    } catch (err) {
      setError(err.message || 'La démonstration est momentanément indisponible.');
      setBusy(false);
    }
  };

  // Visiteur non connecté : on entre directement.
  useEffect(() => {
    if (!ready || started.current) return;
    if (user && !user.isDemo) return; // session réelle : on demande confirmation
    started.current = true;
    if (user?.isDemo) {
      navigate('/tableau-de-bord', { replace: true });
      return;
    }
    enter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, user]);

  const settling = !ready || (busy && !error);

  return (
    <div className="grid min-h-dvh place-items-center bg-ivory px-6 text-center">
      <div className="w-full max-w-[400px]">
        <div className="flex justify-center">
          <Logo />
        </div>

        {settling && !error && (
          <p className="mt-10 inline-flex items-center gap-2 text-[13px] text-muted">
            <Spinner /> Ouverture de la démonstration…
          </p>
        )}

        {error && (
          <div className="mt-8 text-left">
            <Alert>{error}</Alert>
            <button type="button" onClick={enter} className="btn-ink mt-5 w-full py-3.5">
              Réessayer <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/" className="btn-ghost mt-2.5 w-full py-3">
              Retour à l’accueil
            </Link>
          </div>
        )}

        {ready && user && !user.isDemo && !busy && (
          <div className="mt-8">
            <p className="eyebrow">Compte de démonstration</p>
            <h1 className="display mt-2 text-[28px] leading-tight">Entrer dans la démo ?</h1>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Vous êtes connecté en tant que <span className="font-medium text-ink">{user.name || user.email}</span>.
              La démo ouvrira un autre compte (lecture seule) et remplacera cette session.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button type="button" onClick={enter} className="btn-ink w-full py-3.5">
                <Shield className="h-4 w-4" /> Entrer dans la démo
              </button>
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  navigate('/', { replace: true });
                }}
                className="btn-ghost w-full py-3"
              >
                Quitter mon compte d’abord
              </button>
              <Link to="/tableau-de-bord" className="mt-1 text-[12.5px] font-medium text-muted hover:text-ink">
                Retour à mon espace
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
