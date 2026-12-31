import { Link } from 'react-router-dom';

/**
 * SmaAlbum mark: two bold interlocking rings — marriage, nothing else to decode.
 * Deliberately simple so it still reads at favicon size.
 */
export function Logo({ tone = 'ink', compact = false, to = '/' }) {
  const ivory = tone === 'ivory';
  const cream = tone === 'cream';
  const tile = cream ? 'rgba(250,248,237,0.10)' : ivory ? 'rgba(250,247,241,0.12)' : '#201B16';
  const ink = cream ? '#FAF8ED' : ivory ? '#FAF7F1' : '#201B16';
  const gold = cream ? '#FFD279' : ivory ? '#D9BC85' : '#8A6635';

  return (
    <Link to={to} className="inline-flex items-center gap-2.5" aria-label="SmaAlbum — accueil">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="17" fill={tile} />
        <circle cx="25.5" cy="32" r="10.5" fill="none" stroke={gold} strokeWidth="4.6" />
        <circle cx="38.5" cy="32" r="10.5" fill="none" stroke={cream ? '#FAF8ED' : '#FAF7F1'} strokeWidth="4.6" />
      </svg>
      {!compact && (
        <span className="wordmark text-[21px] leading-none tracking-[0.005em]" style={{ color: ink }}>
          Sma<em className="not-italic" style={{ fontStyle: 'italic', color: gold }}>Album</em>
        </span>
      )}
    </Link>
  );
}
