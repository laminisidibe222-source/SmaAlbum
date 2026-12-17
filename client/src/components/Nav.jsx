import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { Close, Menu } from './Icons';
import { useAuth } from '../context/AuthContext';

const links = [
  { href: '#collector', label: 'Le collector' },
  { href: '#comment', label: 'Comment ça marche' },
  { href: '#tarif', label: 'Le tarif' },
  { href: '#faq', label: 'Questions' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
          solid
            ? 'border-b border-line/80 bg-ivory/95 shadow-[0_10px_30px_-26px_rgba(32,27,22,0.55)] backdrop-blur-md'
            : 'border-b border-transparent bg-ivory/70 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] font-medium text-ink-soft transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {user ? (
              <button type="button" className="btn-ink" onClick={() => navigate('/tableau-de-bord')}>
                Mon espace
              </button>
            ) : (
              <>
                <Link to="/connexion" className="text-[13px] font-medium text-ink-soft hover:text-ink">
                  Se connecter
                </Link>
                <Link to="/demo" className="text-[13px] font-medium text-ink-soft hover:text-ink">
                  Voir la démo
                </Link>
                <Link to="/inscription" className="btn-ink">
                  Créer mon collector
                </Link>
              </>
            )}
          </div>

          <Link to={user ? '/tableau-de-bord' : '/inscription'} className="btn-ink h-9 px-4 text-[12px] lg:hidden">
            {user ? 'Mon espace' : 'Commencer'}
          </Link>
        </div>
      </header>

      {/* Mobile drawer — opens from the same side as the hamburger. */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[86%] max-w-[330px] flex-col bg-ivory px-6 pb-8 pt-5 shadow-lift transition-transform duration-300 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink"
              aria-label="Fermer le menu"
            >
              <Close className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="display border-b border-line/70 py-3.5 text-[22px] text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-2.5 pt-8">
            <Link to={user ? '/tableau-de-bord' : '/inscription'} className="btn-ink w-full">
              {user ? 'Mon espace' : 'Créer mon collector'}
            </Link>
            {!user && (
              <>
                <Link to="/demo" className="btn-ghost w-full">
                  Voir la démo
                </Link>
                <Link to="/connexion" className="btn-ghost w-full">
                  Se connecter
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
