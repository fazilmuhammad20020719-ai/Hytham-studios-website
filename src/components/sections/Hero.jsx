import { useRef } from 'react';
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';
import { EASE } from '../../lib/motion';
import { renderAccent } from '../ui/Title';
import Button from '../ui/Button';
import Media from '../ui/Media';
import Icon from '../ui/Icon';
import { bookingHref } from '../../data/site';

/*
 * Hero reel: placeholder stills that will become video clips.
 * Swap `src` for real stills, or add `video: '/media/clip.mp4'`.
 */
const REEL = [
  { src: 'reel1', label: 'Brand film' },
  { src: 'reel3', label: 'Web design' },
  { src: 'reel2', label: 'Post-production' },
  { src: 'reel7', label: 'Brand identity' },
  { src: 'reel5', label: 'Digital marketing' },
  { src: 'reel4', label: 'Podcast' },
  { src: 'reel9', label: 'AI creative' },
  { src: 'reel6', label: 'Photography' },
  { src: 'reel8', label: 'Event film' },
];

export default function Hero({
  eyebrow = 'Creative marketing agency',
  title = 'Creative that makes\nyour brand *visible.*',
  lead = 'Branding, video, motion, marketing, websites, software, content and AI. Complete creative, digital and marketing solutions from one team.',
}) {
  const words = title.split(/(\s+)/);
  return (
    <section className="relative overflow-hidden pt-36 md:pt-44">
      <div className="beam" />
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_30%,#000,transparent_70%)]" />

      <div className="container-x relative text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>
          <span className="chip !border-white/20 !bg-white/[.06] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> {eyebrow}
          </span>
        </motion.div>

        <h1 className="display mx-auto mt-7 max-w-5xl text-[48px] sm:text-[72px] lg:text-[104px]">
          {words.map((w, i) =>
            /^\s+$/.test(w) ? (
              w.includes('\n') ? <br key={i} className="hidden md:block" /> : ' '
            ) : (
              <span key={i} className="inline-block overflow-hidden pb-[.12em] align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%', rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.3 + i * 0.035 }}
                >
                  {renderAccent(w)}
                </motion.span>
              </span>
            ),
          )}
        </h1>

        <motion.p
          className="lead mx-auto mt-7 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.75 }}
        >
          {lead}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.9 }}
        >
          <Button to={bookingHref()}>Book a FREE call</Button>
          <Button to="/work" variant="ghost" icon="arrowUpRight">See our work</Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.9 }}
      >
        <ReelCarousel />
      </motion.div>
    </section>
  );
}

/*
 * Curved 3D reel (Burnwe-style coverflow), drifting endlessly.
 * Positions are written straight to the DOM each frame for smoothness.
 */
function ReelCarousel() {
  const wrap = useRef(null);
  const cards = useRef([]);
  const offset = useRef(0);
  const hover = useRef(false);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    const el = wrap.current;
    if (!el) return;
    const w = el.offsetWidth;
    const cardW = Math.min(Math.max(w * 0.2, 170), 300);
    const gap = cardW * 1.08;
    const total = gap * REEL.length;
    if (!reduce) offset.current = (offset.current + (delta / 1000) * (hover.current ? 10 : 34)) % total;
    cards.current.forEach((c, i) => {
      if (!c) return;
      let x = ((i * gap - offset.current) % total + total) % total - total / 2 + gap / 2;
      const n = x / (w / 2); // -1 … 1 across the viewport
      const a = Math.max(-1.4, Math.min(1.4, n));
      const rot = -a * 32;
      const z = -Math.abs(a) * cardW * 0.9;
      const y = Math.abs(a) * Math.abs(a) * -30;
      c.style.width = `${cardW}px`;
      c.style.transform = `translate3d(${x - cardW / 2}px, ${y}px, ${z}px) rotateY(${rot}deg)`;
      c.style.zIndex = String(100 - Math.round(Math.abs(a) * 50));
      c.style.opacity = String(Math.max(0, 1 - Math.max(0, Math.abs(a) - 0.9) * 2.2));
    });
  });

  return (
    <div
      ref={wrap}
      className="relative mt-16 h-[300px] [perspective:1400px] sm:h-[380px] md:mt-20 lg:h-[460px]"
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      aria-label="Showreel preview"
    >
      <div className="absolute left-1/2 top-6 h-full [transform-style:preserve-3d]">
        {REEL.map((r, i) => (
          <div key={i} ref={(el) => (cards.current[i] = el)} className="absolute left-0 top-0 will-change-transform">
            <div className="glass overflow-hidden !rounded-[22px] p-1.5">
              <Media src={r.src} video={r.video} alt={r.label} width={600} sizes="300px" eager={i < 5} className="aspect-[3/4] rounded-[17px]">
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                  <span className="rounded-pill bg-night/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[.12em] text-snow/80">{r.label}</span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-snow/90 text-night"><Icon name="play" className="ml-0.5 h-3 w-3" /></span>
                </div>
              </Media>
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
