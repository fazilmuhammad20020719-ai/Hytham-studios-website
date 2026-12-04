import { motion } from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import Icon from '../ui/Icon';
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion';
import { WHY } from '../../data/content';

export default function WhyChoose() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHead
          eyebrow="Why Hytham Studios"
          title="One team for everything your brand *needs.*"
          lead="Instead of hiring a designer, a video crew, an ads freelancer and a web company separately, you get one partner. The brand looks the same everywhere, the work connects, and the marketing is built to bring results."
        />
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={VIEWPORT} className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {WHY.map((w, i) => (
            <motion.article key={w.title} variants={fadeUp} custom={i} className="glass group p-7 transition-transform duration-700 ease-expo hover:-translate-y-2 md:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-panel bg-white/[.06] text-lime ring-1 ring-white/10 transition-colors duration-500 group-hover:bg-lime group-hover:text-night">
                <Icon name={w.icon} className="h-5 w-5" />
              </span>
              <h3 className="h3 mt-10">{w.title}</h3>
              <p className="mt-3 font-mono text-[13.5px] leading-[1.75] text-white/55">{w.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
