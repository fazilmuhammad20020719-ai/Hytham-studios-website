import { useTheme } from '../../lib/theme';

/* Sliding switch: moon (dark) ↔ sun (light). */
export default function ThemeToggle({ className = '' }) {
  const [theme, toggle] = useTheme();
  const light = theme === 'light';
  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      title={light ? 'Dark mode' : 'Light mode'}
      onClick={toggle}
      className={`group relative flex h-11 w-[76px] shrink-0 items-center rounded-full border border-white/15 bg-white/[.04] p-1 transition-colors duration-500 hover:border-white/40 ${className}`}
    >
      {/* track icons */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-[11px] text-white/40">
        <Moon className="h-4 w-4" />
        <Sun className="h-4 w-4" />
      </span>
      {/* knob */}
      <span
        className={`relative z-10 grid h-9 w-9 place-items-center rounded-full bg-lime text-night shadow-[0_4px_14px_-4px_rgba(0,0,0,.4)] transition-transform duration-500 ease-back ${light ? 'translate-x-[30px]' : 'translate-x-0'}`}
      >
        {light ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </span>
    </button>
  );
}

function Moon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
    </svg>
  );
}

function Sun({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
