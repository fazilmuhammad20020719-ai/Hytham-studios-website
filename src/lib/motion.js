/* Shared motion tokens. Burnwe-style easeOutExpo, softened for the Hytham "burst, then settle" feel. */
export const EASE = [0.19, 1, 0.22, 1];
export const EASE_OUT = [0.33, 1, 0.68, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: i * 0.08 } }),
};

export const stagger = (s = 0.08, d = 0) => ({ hidden: {}, show: { transition: { staggerChildren: s, delayChildren: d } } });

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: EASE } },
};

export const VIEWPORT = { once: true, amount: 0.2 };
