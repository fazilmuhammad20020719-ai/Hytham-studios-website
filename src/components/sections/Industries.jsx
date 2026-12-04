import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import Media from '../ui/Media';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import { INDUSTRIES } from '../../data/content';
import { bookingHref } from '../../data/site';

/* Sticky stacking cards: each card pins and the one below slides over it. */
export default function Industries() {
  const [count, setCount] = useState(4);
  const list = INDUSTRIES.slice(0, count);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section id="industries" className="section">
      <div className="container-x">
        <SectionHead
          eyebrow="Industries"
          title="Creative expertise across *every* industry"
          lead="From new brands to established companies, we make work that explains, builds trust and grows revenue, whatever you sell."
        />
        <div ref={ref} className="mt-16">
          {list.map((ind, i) => (
            <Card key={ind.title} ind={ind} i={i} n={list.length} progress={scrollYProgress} />
          ))}
        </div>
        {count < INDUSTRIES.length && (
          <div className="mt-12 text-center">
            <button type="button" onClick={() => setCount(INDUSTRIES.length)} className="btn-ghost group">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-expo group-hover:translate-y-0.5"><Icon name="arrowDown" className="h-3.5 w-3.5" /></span>
              Load more industries
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Card({ ind, i, n, progress }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const filter = useTransform(progress, [i / n, Math.min(1, (i + 1.2) / n)], ['brightness(1)', i === n - 1 ? 'brightness(1)' : 'brightness(.45)']);
  return (
    <div className="mb-6 md:sticky md:mb-10" style={{ top: `${96 + i * 18}px` }}>
      <motion.article
        style={{ scale, filter, transformOrigin: 'top center' }}
        initial={{ y: 60 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="glass grid overflow-hidden !bg-ink-12 p-2 md:grid-cols-[1.15fr_1fr] md:p-3"
      >
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          <Media src={ind.image} alt={ind.title} width={900} className="col-span-2 aspect-[16/9] rounded-[20px] md:aspect-[16/10]" />
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10 lg:p-14">
          <span className="font-mono text-[12px] text-white/40">{String(i + 1).padStart(2, '0')} / {String(8).padStart(2, '0')}</span>
          <h3 className="mt-4 font-display text-[36px] leading-[1.05] md:text-[48px]">{ind.title}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-white/65 md:text-base">{ind.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">{ind.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          <div className="mt-8"><Button to={bookingHref()} variant="white" className="!py-3">Start a project</Button></div>
        </div>
      </motion.article>
    </div>
  );
}
