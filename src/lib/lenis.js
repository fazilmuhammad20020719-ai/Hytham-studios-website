/* Smooth scrolling (desktop pointer devices only). One shared instance. */
import Lenis from 'lenis';

let lenis = null;

export function initLenis() {
  if (typeof window === 'undefined' || lenis) return lenis;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return null;
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  return lenis;
}

export const getLenis = () => lenis;

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  window.scrollTo(0, 0);
}

export function scrollToEl(el, offset = -88) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.2 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
}

export function lockScroll(lock) {
  document.documentElement.style.overflow = lock ? 'hidden' : '';
  if (lenis) (lock ? lenis.stop() : lenis.start());
}
