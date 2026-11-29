import { Link, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import NewCollectorPage from './pages/NewCollectorPage';
import CollectorPage from './pages/CollectorPage';
import PublicAlbumPage from './pages/PublicAlbumPage';
import PaymentReturnPage from './pages/PaymentReturnPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Logo } from './components/Logo';

function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-ivory px-6 text-center">
      <div>
        <Logo />
        <p className="eyebrow mt-10">Erreur 404</p>
        <h1 className="display mt-3 text-[36px] leading-tight">Cette page n’existe pas.</h1>
        <p className="mx-auto mt-2 max-w-[320px] text-[13px] text-muted">
          Le lien est peut-être ancien. Retournez à l’accueil pour retrouver votre collector.
        </p>
        <Link to="/" className="btn-ink mt-6">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/connexion" element={<LoginPage />} />
      <Route path="/inscription" element={<SignupPage />} />
      <Route path="/paiement/retour" element={<PaymentReturnPage />} />
      <Route path="/album/:slug" element={<PublicAlbumPage />} />
      <Route
        path="/tableau-de-bord"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/nouveau"
        element={
          <ProtectedRoute>
            <NewCollectorPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/collecteur/:id"
        element={
          <ProtectedRoute>
            <CollectorPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
