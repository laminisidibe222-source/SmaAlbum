import { Link } from 'react-router-dom';

export function Logo({ tone = 'ink', compact = false, to = '/' }) {
  const ink = tone === 'ivory' ? '#FAF7F1' : '#201B16';
  const gold = tone === 'ivory' ? '#C6A76B' : '#B08D57';

  return (
    <Link to={to} className="inline-flex items-center gap-2.5" aria-label="SmaAlbum — accueil">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="17" fill={tone === 'ivory' ? 'rgba(250,247,241,0.12)' : '#201B16'} />
        <circle cx="24" cy="25" r="7" fill="none" stroke={gold} strokeWidth="2.4" />
        <circle cx="40" cy="25" r="7" fill="none" stroke={ink} strokeWidth="2.4" />
        <path d="M24 30c0 8 4 12 8 12s8-4 8-12" fill="none" stroke={gold} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M18 47h28" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="display text-[21px] leading-none tracking-[-0.01em]" style={{ color: ink }}>
          Sma<span style={{ color: gold }}>Album</span>
        </span>
      )}
    </Link>
  );
}
