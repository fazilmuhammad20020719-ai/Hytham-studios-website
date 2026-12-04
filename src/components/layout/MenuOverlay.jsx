import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';
import { lockScroll } from '../../lib/lenis';
import { NAV, SITE, bookingHref, whatsappHref } from '../../data/site';
import { SERVICES } from '../../data/services';
import Icon from '../ui/Icon';
import SmartLink from '../ui/SmartLink';

export default function MenuOverlay({ onClose }) {
  useEffect(() => {
    lockScroll(true);
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { lockScroll(false); window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-40 overflow-y-auto bg-ink"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease: EASE }}
      data-lenis-prevent
    >
      <div className="beam" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_70%)]" />
      <div className="container-x relative grid min-h-full gap-12 pb-12 pt-28 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:pt-36">
        <nav aria-label="Menu">
          <ul className="space-y-1">
            {NAV.map((l, i) => (
              <li key={l.to} className="overflow-hidden">
                <motion.div
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '110%' }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group flex items-baseline gap-5 py-1 font-display text-[52px] leading-[1.05] transition-colors duration-300 sm:text-[72px] lg:text-[88px] ${isActive ? 'text-white' : 'text-white/45 hover:text-white'}`
                    }
                  >
                    <span className="font-mono text-xs text-white/30">{String(i + 1).padStart(2, '0')}</span>
                    <span className="transition-transform duration-500 ease-expo group-hover:translate-x-3 group-hover:italic">{l.label}</span>
                  </NavLink>
                </motion.div>
              </li>
            ))}
          </ul>
        </nav>

        <motion.aside
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
          className="flex flex-col gap-10 lg:pt-4"
        >
          <div>
            <p className="eyebrow mb-5">Services</p>
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} onClick={onClose} className="group flex items-center gap-3 text-[15px] text-white/70 transition-colors hover:text-white">
                    <span className="font-mono text-[11px] text-white/30">{s.n}</span>
                    <span className="ulink">{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass p-6">
            <p className="font-display text-3xl">Have an idea?</p>
            <p className="mt-2 font-mono text-[13px] text-white/55">Free 15-minute intro call. No pitch, just clarity.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to={bookingHref()} onClick={onClose} className="btn-lime !py-3 !text-[14px]">Book a call</Link>
              <SmartLink href={whatsappHref()} onClick={onClose} className="btn-ghost !py-3 !text-[14px]"><Icon name="whatsapp" className="h-4 w-4" />WhatsApp</SmartLink>
            </div>
            <a href={`mailto:${SITE.email}`} className="ulink mt-5 inline-block font-mono text-[13px] text-white/70">{SITE.email}</a>
          </div>
        </motion.aside>
      </div>
    </motion.div>
  );
}
