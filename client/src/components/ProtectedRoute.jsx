import { Navigate, useLocation } from 'react-router-dom';
import { Spinner } from './ui';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();
  const location = useLocation();

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center bg-ivory">
        <div className="flex items-center gap-2 text-[13px] text-muted">
          <Spinner /> Ouverture de votre espace…
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  return children;
}
