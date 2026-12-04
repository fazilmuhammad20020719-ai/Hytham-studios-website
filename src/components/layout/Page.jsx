/* Wraps each route: fade + rise in, fade out, with a black curtain that lifts on enter. */
import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';

export default function Page({ children }) {
  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[70] origin-top bg-ink-12"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        style={{ transformOrigin: 'top' }}
      >
        <div className="absolute inset-x-0 bottom-0 h-px bg-lime/60" />
      </motion.div>
      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.15 } }}
        exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE } }}
      >
        {children}
      </motion.main>
    </>
  );
}
