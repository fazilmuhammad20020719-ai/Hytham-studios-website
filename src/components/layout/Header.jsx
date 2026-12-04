import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import MenuOverlay from './MenuOverlay';
import ThemeToggle from '../ui/ThemeToggle';
import { NAV, bookingHref } from '../../data/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y < 240 || y < last - 4 ? false : y > last + 4 ? true : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-expo ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className={`transition-[background-color,border-color] duration-500 ${scrolled && !open ? 'border-b border-white/10 bg-ink/70 backdrop-blur-xl' : 'border-b border-transparent'}`}>
          <div className="container-x flex h-[72px] items-center justify-between gap-6">
            <Link to="/" aria-label="Hytham Studios, home" className="relative z-[60] shrink-0">
              <Logo className="w-[124px] md:w-[138px]" />
            </Link>

            <nav aria-label="Main" className={`glass-soft hidden items-center gap-1 rounded-pill p-1 transition-opacity duration-500 lg:flex ${open ? "pointer-events-none opacity-0" : ""}`}>
              {NAV.slice(1).map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `rounded-pill px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${isActive ? 'bg-white text-ink' : 'text-white/70 hover:text-white'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="relative z-[60] flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <Button to={bookingHref()} className="!hidden !px-5 !py-2.5 !text-[14px] md:!inline-flex">Book a call</Button>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="group grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[.04] backdrop-blur transition-colors hover:border-white/40"
              >
                <span className="relative block h-3 w-5">
                  <span className={`absolute left-0 h-[2px] w-5 rounded bg-white transition-all duration-500 ease-expo ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 h-[2px] rounded bg-white transition-all duration-500 ease-expo ${open ? 'top-[5px] w-5 -rotate-45' : 'top-[10px] w-3 group-hover:w-5'}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>{open && <MenuOverlay onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
