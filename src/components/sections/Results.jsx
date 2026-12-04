import { motion } from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import Counter from '../ui/Counter';
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion';
import { RESULTS } from '../../data/content';

export default function Results() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="on-dark glass overflow-hidden px-6 py-16 md:px-14 md:py-20">
          <div className="beam opacity-60" />
          <SectionHead
            className="relative"
            eyebrow="Results"
            title="Work that *performs.*"
            lead="Creative is only great when it works. Every project is tied to a business goal and measured against it."
          />
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={VIEWPORT} className="relative mt-14 grid gap-px overflow-hidden rounded-panel bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map((r, i) => (
              <motion.div key={r.label} variants={fadeUp} custom={i} className="bg-ink-12 p-8 text-center md:p-10">
                <Counter value={r.value} suffix={r.suffix} className="font-display text-[52px] leading-none md:text-[64px]" />
                <p className="mt-4 text-[15px] font-medium">{r.label}</p>
                <p className="mt-1 font-mono text-[12px] text-white/45">{r.note}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
