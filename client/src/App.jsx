import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { WhatsAppButton } from './components/WhatsAppButton';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ForgotPage from './pages/ForgotPage';
import ResetPage from './pages/ResetPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import NewCollectorPage from './pages/NewCollectorPage';
import CollectorPage from './pages/CollectorPage';
import PublicAlbumPage from './pages/PublicAlbumPage';
import PaymentReturnPage from './pages/PaymentReturnPage';
import DemoPage from './pages/DemoPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PageMeta } from './components/PageMeta';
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
  const { pathname } = useLocation();
  const privateArea = ['/tableau-de-bord', '/nouveau', '/collecteur', '/paiement'].some((p) => pathname.startsWith(p));

  return (
    <>
    <Routes>
      <Route
        path="/"
        element={
          <>
            <PageMeta
              title="SmaAlbum — Collector photo de mariage au Sénégal · 5 000 FCFA"
              description="SmaAlbum réunit les photos de votre mariage dans un album privé. Vos invités déposent leurs photos par un simple lien, sans application. 5 000 FCFA une seule fois, paiement SasPay."
              path="/"
            />
            <LandingPage />
          </>
        }
      />
      <Route
        path="/connexion"
        element={
          <>
            <PageMeta
              title="Connexion — SmaAlbum"
              description="Connectez-vous pour retrouver vos collectors de mariage et partager le lien avec vos invités."
              path="/connexion"
            />
            <LoginPage />
          </>
        }
      />
      <Route
        path="/demo"
        element={
          <>
            <PageMeta
              title="Démonstration — SmaAlbum"
              description="Visitez un collector terminé : les photos déposées par les invités et l’album final."
              path="/demo"
            />
            <DemoPage />
          </>
        }
      />
      <Route
        path="/mot-de-passe-oublie"
        element={
          <>
            <PageMeta
              title="Mot de passe oublié — SmaAlbum"
              description="Recevez un lien pour choisir un nouveau mot de passe et retrouver vos collectors."
              path="/mot-de-passe-oublie"
              robots="noindex, nofollow"
            />
            <ForgotPage />
          </>
        }
      />
      <Route
        path="/reinitialiser"
        element={
          <>
            <PageMeta
              title="Nouveau mot de passe — SmaAlbum"
              description="Choisissez un nouveau mot de passe pour votre compte SmaAlbum."
              path="/reinitialiser"
              robots="noindex, nofollow"
            />
            <ResetPage />
          </>
        }
      />
      <Route
        path="/inscription"
        element={
          <>
            <PageMeta
              title="Créer un collector photo de mariage — SmaAlbum"
              description="Créez votre collector en cinq minutes : un lien privé où vos invités déposent leurs photos de mariage. 5 000 FCFA une seule fois."
              path="/inscription"
            />
            <SignupPage />
          </>
        }
      />
      <Route
        path="/paiement/retour"
        element={
          <>
            <PageMeta title="Paiement — SmaAlbum" description="Confirmation du paiement du collector." path="/paiement/retour" robots="noindex, nofollow" />
            <PaymentReturnPage />
          </>
        }
      />
      <Route
        path="/album/:slug"
        element={
          <>
            <PageMeta title="Album privé — SmaAlbum" description="Album photo privé partagé par les mariés." path="/album" robots="noindex, nofollow" />
            <PublicAlbumPage />
          </>
        }
      />
      <Route
        path="/tableau-de-bord"
        element={
          <ProtectedRoute>
            <PageMeta title="Mes collectors — SmaAlbum" description="Vos collectors de mariage." path="/tableau-de-bord" robots="noindex, nofollow" />
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/nouveau"
        element={
          <ProtectedRoute>
            <PageMeta title="Nouveau mariage — SmaAlbum" description="Créer un collector." path="/nouveau" robots="noindex, nofollow" />
            <NewCollectorPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/collecteur/:id"
        element={
          <ProtectedRoute>
            <PageMeta title="Collector — SmaAlbum" description="Votre collector." path="/collecteur" robots="noindex, nofollow" />
            <CollectorPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <>
            <PageMeta title="Page introuvable — SmaAlbum" description="Cette page n'existe pas." path="/404" robots="noindex, nofollow" />
            <NotFound />
          </>
        }
      />
    </Routes>
    {!privateArea && <WhatsAppButton />}
    </>
  );
}
