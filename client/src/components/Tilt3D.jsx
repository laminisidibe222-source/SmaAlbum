import { useCallback, useEffect, useRef } from 'react';

/**
 * Lightweight 3D tilt + moving glare, built on CSS variables so React never
 * re-renders while the pointer moves. Disabled on touch screens and for people
 * who ask for reduced motion.
 */
export function Tilt3D({ children, className = '', max = 8, glare = true, radius = 26 }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const enabled = useRef(false);

  useEffect(() => {
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    enabled.current = hover && !calm;
    // On phones there is no cursor: give the frame a slow idle sway instead.
    if (!hover && !calm && ref.current) ref.current.dataset.idle = 'true';
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const move = useCallback(
    (event) => {
      if (!enabled.current || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${(-(py - 0.5) * max * 2).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        el.dataset.active = 'true';
      });
    },
    [max],
  );

  const reset = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.dataset.active = 'false';
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '50%');
  }, []);

  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      data-active="false"
    >
      <div className="tilt-inner">
        {children}
        {glare && <span className="tilt-glare" style={{ borderRadius: `${radius}px` }} aria-hidden="true" />}
      </div>
    </div>
  );
}
