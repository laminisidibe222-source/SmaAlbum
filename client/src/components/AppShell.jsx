import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { Close, Menu, Plus, Shield } from './Icons';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/tableau-de-bord', label: 'Mes collecteurs' },
  { to: '/nouveau', label: 'Nouveau mariage' },
];

export function AppShell({ children, wide = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location.pathname]);

  const initials = (user?.name || 'S')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <div className="min-h-dvh bg-[#f6f2ea]">
      {user?.isDemo && (
        <div className="bg-ink px-5 py-2.5 text-center text-[11.5px] leading-relaxed text-ivory/80 sm:px-8">
          <span className="inline-flex items-center gap-1.5 font-medium text-ivory">
            <Shield className="h-3.5 w-3.5 text-gold" /> Compte de démonstration — lecture seule
          </span>
          {' · '}
          <Link
            to="/inscription"
            className="whitespace-nowrap font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold"
          >
            Créer mon propre collector
          </Link>
        </div>
      )}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-ivory/95 backdrop-blur-md">
        <div className={`mx-auto flex h-[66px] items-center justify-between px-5 sm:px-8 ${wide ? 'max-w-[1240px]' : 'max-w-[1120px]'}`}>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-ink md:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo to="/tableau-de-bord" />
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                    isActive ? 'bg-ink text-ivory' : 'text-ink-soft hover:bg-blush'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/nouveau" className="btn-ink hidden h-9 px-4 text-[12px] sm:inline-flex md:hidden lg:inline-flex">
              <Plus className="h-3.5 w-3.5" /> Nouveau
            </Link>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[11px] font-semibold text-ivory">{initials}</span>
              <span className="max-w-[110px] truncate text-[12px] font-medium text-ink-soft">{user?.name || user?.email}</span>
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="rounded-full border border-line px-3 py-1.5 text-[11.5px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              Quitter
            </button>
          </div>
        </div>
      </header>

      <div className={`mx-auto px-5 pb-16 pt-8 sm:px-8 ${wide ? 'max-w-[1240px]' : 'max-w-[1120px]'}`}>{children}</div>

      {/* Mobile drawer, opened from the same side as the hamburger */}
      <div className={`fixed inset-0 z-40 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 bg-ink/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[86%] max-w-[320px] flex-col bg-ivory px-6 pb-8 pt-5 shadow-lift transition-transform duration-300 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo to="/tableau-de-bord" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line"
              aria-label="Fermer le menu"
            >
              <Close className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{user?.name || 'Mon compte'}</p>
          <p className="text-[11.5px] text-muted">{user?.email}</p>

          <nav className="mt-6 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-[14px] font-medium ${isActive ? 'bg-ink text-ivory' : 'text-ink-soft'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={async () => {
              await logout();
              navigate('/');
            }}
            className="mt-auto rounded-full border border-line py-3 text-[12.5px] font-medium text-ink-soft"
          >
            Se déconnecter
          </button>
        </div>
      </div>
    </div>
  );
}
