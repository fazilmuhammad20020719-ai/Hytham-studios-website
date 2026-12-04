import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import Media from '../ui/Media';
import Icon from '../ui/Icon';
import Button from '../ui/Button';
import { fadeUp, stagger } from '../../lib/motion';
import { WORK } from '../../data/work';

/* Selected work: asymmetric bento of project cards. */
export default function WorkShowcase({ items = WORK.slice(0, 5), head = true }) {
  return (
    <section id="work" className="on-dark section bg-ink">
      <div className="container-x">
        {head && (
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHead align="left" eyebrow="Selected work" title="Ideas, made *visible*" lead="A look at the kind of work we make for brands across every industry." />
            <Button to="/work" variant="ghost" icon="arrowUpRight">View all work</Button>
          </div>
        )}
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="mt-14 grid gap-5 md:grid-cols-6">
          {items.map((w, i) => (
            <ProjectCard key={w.slug} w={w} i={i} className={['md:col-span-4', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2'][i % 5]} tall={i === 1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function ProjectCard({ w, i = 0, className = '', tall = false }) {
  return (
    <motion.article variants={fadeUp} custom={i % 3} className={className}>
      <Link to={`/work/${w.slug}`} className="group block h-full">
        <Media
          src={w.cover}
          video={w.video}
          alt={w.title}
          width={1200}
          className={`rounded-card ${tall ? 'aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px]' : 'aspect-[4/3]'} ${className.includes('col-span-4') ? 'md:aspect-[16/9]' : ''}`}
          imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.06]"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/90 via-night/25 to-night/10" />
          <div className="absolute inset-0 flex flex-col justify-between p-5 text-snow md:p-6">
            <div className="flex items-center justify-between">
              <span className="rounded-pill bg-night/55 px-3 py-1 font-mono text-[11px] uppercase tracking-[.12em] text-snow/85 backdrop-blur-md">{w.category}</span>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-snow text-night transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:bg-lime">
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </span>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[.12em] text-snow/70">{w.client}</p>
              <h3 className="mt-2 max-w-md font-display text-[22px] leading-[1.15] md:text-[26px]">{w.title}</h3>
            </div>
          </div>
        </Media>
      </Link>
    </motion.article>
  );
}
