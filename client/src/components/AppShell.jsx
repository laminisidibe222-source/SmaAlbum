import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { ArrowRight, Close, Menu, Plus, Shield } from './Icons';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/tableau-de-bord', label: 'Mes collecteurs', meta: 'Vos albums' },
  { to: '/nouveau', label: 'Nouveau mariage', meta: 'Créer un collector' },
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

  const signOut = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="lp-stage app-stage">
      <div className="lp-sheet app-sheet">
        {user?.isDemo && (
          <div className="app-demo-banner">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#faf8ed]">
              <Shield className="h-3.5 w-3.5 text-[#ffd279]" /> Compte de démonstration — lecture seule
            </span>
            {' · '}
            <Link to="/inscription" className="font-bold text-[#ffd279] underline decoration-[#ffd279]/40 underline-offset-4 hover:decoration-[#ffd279]">
              Créer mon propre collector
            </Link>
          </div>
        )}

        <header className="lp-header app-header">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="app-burger"
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Logo to="/tableau-de-bord" />

          <nav className="lp-nav-pill">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `lp-nav-cell ${isActive ? 'is-active' : ''}`}
              >
                <span className="lp-nav-label">{item.label}</span>
                <span className="lp-nav-meta">{item.meta}</span>
              </NavLink>
            ))}
            <Link to="/nouveau" className="lp-nav-go" aria-label="Créer un collector">
              <ArrowRight />
            </Link>
          </nav>

          <div className="lp-header-actions">
            <Link to={user?.isDemo ? '/inscription' : '/nouveau'} className="lp-btn lp-btn-solid lp-btn-sm app-cta">
              <Plus className="h-3.5 w-3.5" /> {user?.isDemo ? 'Créer le mien' : 'Nouveau collector'}
            </Link>

            <div className="app-user">
              <span className="app-avatar">{initials}</span>
              <span className="app-user-name">{user?.name || user?.email}</span>
            </div>

            <button type="button" onClick={signOut} className="lp-btn lp-btn-ghost lp-btn-sm app-signout">
              Quitter
            </button>
          </div>
        </header>

        <main className={`app-body ${wide ? 'app-body--wide' : ''}`}>{children}</main>
      </div>

      {/* Tiroir mobile */}
      <div className={`fixed inset-0 z-40 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 bg-[#2d3134]/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[86%] max-w-[320px] flex-col bg-[#faf8ed] px-6 pb-8 pt-5 shadow-lift transition-transform duration-300 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo to="/tableau-de-bord" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#e9e5d8] text-[#2d3134]"
              aria-label="Fermer le menu"
            >
              <Close className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9aa4a9]">{user?.name || 'Mon compte'}</p>
          <p className="text-[11.5px] text-[#767f85]">{user?.email}</p>

          <nav className="mt-6 flex flex-col gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-[14px] font-bold transition-colors ${
                    isActive ? 'bg-[#2d3134] text-[#faf8ed]' : 'text-[#4b5459] hover:bg-[#ffd279]/40'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={signOut}
            className="mt-auto rounded-full border border-[#e9e5d8] py-3 text-[12.5px] font-bold text-[#4b5459]"
          >
            Se déconnecter
          </button>
        </div>
      </div>
    </div>
  );
}
