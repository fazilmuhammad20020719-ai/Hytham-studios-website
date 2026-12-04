/*
 * Preloader controller. The loader itself (#boot) is in index.html, so the logo icon animation
 * starts on the very first paint, before any JavaScript. It shows the icon only, with the brand
 * logo animation: 8 strokes pop in while the burst turns 315°, then a soft shine (about 3.2 s).
 *
 * This waits until the page has loaded AND the animation has finished (at most MAX_MS),
 * then the icon fades and the curtain lifts. index.html skips #boot after the first visit in a
 * browser session and for reduced-motion users, so then there is nothing to do here.
 */
import { useEffect } from 'react';
import { lockScroll } from '../../lib/lenis';

const ANIM_MS = 3250; // length of the logo animation (shine ends at 2.35 s + 0.85 s)
const MAX_MS = 7000; // never hold the page longer than this on a slow connection
const OUT_MS = 1200; // icon fade + curtain lift

let started = false; // StrictMode runs effects twice in development

export default function IntroLoader() {
  useEffect(() => {
    const boot = document.getElementById('boot');
    if (!boot || started) return;
    started = true;
    lockScroll(true);

    let done = false;
    const lift = () => {
      if (done) return;
      done = true;
      boot.classList.add('out');
      setTimeout(() => {
        boot.remove();
        lockScroll(false);
      }, OUT_MS);
    };
    const whenLoaded = () => setTimeout(lift, Math.max(0, ANIM_MS - performance.now()));
    if (document.readyState === 'complete') whenLoaded();
    else window.addEventListener('load', whenLoaded, { once: true });
    setTimeout(lift, Math.max(0, MAX_MS - performance.now()));
  }, []);

  return null;
}
