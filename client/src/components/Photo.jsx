/**
 * One photo treatment for the whole site: warm grade, film grain, soft vignette
 * and an optional bottom scrim. Every wedding photo goes through it so the
 * landing, the auth pages and the app share the same look.
 */
export function Photo({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  overlay = false,
  tint = true,
  grain = true,
  priority = false,
  children,
}) {
  return (
    <div className={`relative isolate overflow-hidden bg-champagne ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {tint && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#7a4a1f]/25 via-transparent to-[#ffd9a3]/12 mix-blend-multiply"
        />
      )}
      {grain && <span aria-hidden="true" className="grain pointer-events-none absolute inset-0" />}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(32,27,22,0.32)]"
      />
      {overlay && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#201b16]/72 via-[#201b16]/10 to-transparent"
        />
      )}
      {children}
    </div>
  );
}
