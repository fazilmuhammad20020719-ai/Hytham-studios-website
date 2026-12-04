import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Title from '../ui/Title';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Media from '../ui/Media';
import Icon from '../ui/Icon';

/* Split feature: text left, layered media right with floating glass chips. */
export default function FeatureBand({
  eyebrow = 'AI-powered creative',
  title = 'Create with *purpose.*',
  text = 'We turn ideas into work that moves people to act. Our designers, filmmakers, marketers and developers work side by side, and AI sits inside our workflow to make production faster without losing the craft.',
  points = ['Strategy before production', 'AI-assisted, people-directed', 'Built for every channel'],
  image = 'studio',
  image2 = 'ai',
  cta = { to: '/services/ai-powered-creative', label: 'See it in action' },
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.92, 1]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={ref} className="section overflow-hidden">
      <div className="orb -right-40 top-20 h-96 w-96" />
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
          <Title text={title} className="h2 mt-5" />
          <Reveal delay={0.1}><p className="lead mt-6 max-w-xl">{text}</p></Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px] text-white/80">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-lime text-night"><Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /></span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          {cta && <Reveal delay={0.2} className="mt-10"><Button to={cta.to} variant="white">{cta.label}</Button></Reveal>}
        </div>

        <div className="relative">
          <motion.div style={{ scale }} className="glass p-2">
            <Media src={image} alt="" className="aspect-[4/3.4] rounded-[22px]" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="glass absolute -bottom-10 -left-4 w-[46%] p-1.5 sm:-left-10">
            <Media src={image2} alt="" width={600} className="aspect-square rounded-[22px]" />
          </motion.div>
          <div className="glass glass-blur absolute -right-2 top-8 animate-float px-5 py-4 sm:-right-6">
            <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/50">Divisions</p>
            <p className="font-display text-4xl leading-none">8<span className="text-lime">+</span>1 team</p>
          </div>
        </div>
      </div>
    </section>
  );
}
