const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const make = (paths) =>
  function Icon({ className = 'h-4 w-4', ...rest }) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
        {paths.map((d, i) => (
          <path key={i} d={d} {...base} />
        ))}
      </svg>
    );
  };

export const ArrowRight = make(['M4 12h15', 'm13 6 6 6-6 6']);
export const ArrowLeft = make(['M20 12H5', 'm11 18-6-6 6-6']);
export const Check = make(['m4.5 12.5 4.5 4.5L19.5 6.5']);
export const Photo = make(['M3.5 6.5h17v11h-17z', 'M3.5 14l4.5-4 4 4 3-3 5 5', 'M15.5 9.5h.01']);
export const Upload = make(['M12 16V4', 'm7 8.5 5-4.5 5 4.5', 'M4.5 15v3.5h15V15']);
export const Link = make(['M10 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 1 0-5-5l-1 1', 'M14 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 1 0 5 5l1-1']);
export const Lock = make(['M6.5 10.5h11v9h-11z', 'M9 10.5V8a3 3 0 0 1 6 0v2.5']);
export const Calendar = make(['M4.5 6.5h15v13h-15z', 'M8 3.5v4', 'M16 3.5v4', 'M4.5 11h15']);
export const Pin = make(['M12 21s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Z', 'M12 11h.01']);
export const Trash = make(['M4.5 7h15', 'M9.5 7V4.5h5V7', 'M6.5 7l1 13h9l1-13']);
export const Copy = make(['M9 9h10v11H9z', 'M15 9V4H5v11h4']);
export const External = make(['M14 4h6v6', 'M20 4l-8 8', 'M18 14v5.5H4.5V6H10']);
export const Users = make(['M15.5 20v-1.5a3.5 3.5 0 0 0-3.5-3.5H7A3.5 3.5 0 0 0 3.5 18.5V20', 'M9.5 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7', 'M20.5 20v-1.5a3.5 3.5 0 0 0-2.5-3.35', 'M15.5 4.6a3.5 3.5 0 0 1 0 6.8']);
export const Sparkle = make(['M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z']);
export const Shield = make(['M12 3.5l7 2.5v6c0 4.2-3 7.4-7 8.5-4-1.1-7-4.3-7-8.5V6z', 'm9 12 2 2 4-4']);
export const Menu = make(['M4 7h16', 'M4 12h16', 'M4 17h16']);
export const Close = make(['M6 6l12 12', 'M18 6L6 18']);
export const Download = make(['M12 4v11', 'm7.5 10.5 4.5 4.5 4.5-4.5', 'M4.5 20h15']);
export const Heart = make(['M12 20s-7.5-4.4-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.6 12 20 12 20Z']);
export const Edit = make(['M4.5 19.5h4L20 8a2.1 2.1 0 0 0-3-3L5.5 16.5z', 'M14.5 5.5l4 4']);
export const Chevron = make(['m8 10 4 4 4-4']);
export const Plus = make(['M12 5v14', 'M5 12h14']);
