/*
 * Preloader: only the Hytham Studios logo icon, rotating in the centre, until the site has loaded.
 *
 * index.html paints an identical static copy (#boot) before any JavaScript runs. This component
 * takes over from it on mount (same position, same rotation phase, so there is no jump), waits for
 * the window `load` event (at least MIN_MS, at most MAX_MS), then the icon fades and the curtain lifts.
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from '../ui/Logo';
import { EASE } from '../../lib/motion';
import { lockScroll } from '../../lib/lenis';

const MIN_MS = 900; // never just flash
const MAX_MS = 6000; // never block the page on a slow image
export const SPIN_MS = 2400; // one full turn; keep in step with index.html

export default function IntroLoader() {
  const [show, setShow] = useState(true);
  // Same phase as the #boot copy: both are offset by the page clock.
  const [delay] = useState(() => `-${Math.round(performance.now() % SPIN_MS)}ms`);

  useEffect(() => {
    document.getElementById('boot')?.remove();
    lockScroll(true);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setShow(false);
    };
    const whenLoaded = () => setTimeout(finish, Math.max(0, MIN_MS - performance.now()));
    if (document.readyState === 'complete') whenLoaded();
    else window.addEventListener('load', whenLoaded, { once: true });
    const cap = setTimeout(finish, Math.max(0, MAX_MS - performance.now()));
    return () => {
      window.removeEventListener('load', whenLoaded);
      clearTimeout(cap);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={() => lockScroll(false)}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
          role="status"
          aria-label="Loading Hytham Studios"
        >
          <motion.div exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.45, ease: EASE }}>
            <div className="loader-spin w-14 md:w-16" style={{ animationDelay: delay }}>
              <Logo variant="symbol" className="w-full" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
