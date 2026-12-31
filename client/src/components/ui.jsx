import { ArrowRight } from './Icons';

export function Field({ label, hint, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      {label && <span className="label">{label}</span>}
      {children}
      {hint && !error && <span className="mt-1.5 block text-[11.5px] text-muted">{hint}</span>}
      {error && <span className="mt-1.5 block text-[11.5px] font-medium text-[#a4422f]">{error}</span>}
    </label>
  );
}

export function Alert({ tone = 'error', children }) {
  if (!children) return null;
  const tones = {
    error: 'border-[#e8c9c0] bg-[#fbeeea] text-[#8c3527]',
    info: 'border-line bg-blush/60 text-ink-soft',
    gold: 'border-[#ffd279] bg-[#fff6e2] text-[#8a6234]',
  };
  return <div className={`rounded-xl border px-3.5 py-2.5 text-[12.5px] leading-relaxed ${tones[tone]}`}>{children}</div>;
}

export function Spinner({ className = 'h-4 w-4' }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SectionTitle({ eyebrow, title, sub, align = 'left', className = '' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display mt-3 text-[30px] leading-[1.12] sm:text-[38px]">{title}</h2>
      {sub && <p className={`mt-4 text-[14.5px] leading-relaxed text-muted ${align === 'center' ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>{sub}</p>}
    </div>
  );
}

export function TextLink({ to, children, className = '' }) {
  return (
    <a href={to} className={`link inline-flex items-center gap-1.5 text-[13px] ${className}`}>
      {children}
      <ArrowRight className="h-3.5 w-3.5" />
    </a>
  );
}
