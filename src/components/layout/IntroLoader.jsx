/*
 * First-visit intro: the animated logo plays on black, then the curtain lifts.
 * Runs once per browser session; skipped for reduced-motion users.
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AnimatedLogo from '../ui/AnimatedLogo';
import { EASE } from '../../lib/motion';
import { lockScroll } from '../../lib/lenis';

const KEY = 'hs-intro-seen';

export default function IntroLoader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(KEY);
  });

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem(KEY, '1');
    lockScroll(true);
    const t = setTimeout(() => setShow(false), 3300);
    return () => { clearTimeout(t); lockScroll(false); };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1, ease: EASE }}
          onClick={() => setShow(false)}
          aria-hidden="true"
        >
          <motion.div exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <AnimatedLogo className="w-[min(420px,72vw)]" />
          </motion.div>
          <motion.div
            className="absolute bottom-10 left-1/2 h-px w-40 -translate-x-1/2 overflow-hidden bg-white/10"
            exit={{ opacity: 0 }}
          >
            <motion.span
              className="block h-full bg-lime"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.1, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
