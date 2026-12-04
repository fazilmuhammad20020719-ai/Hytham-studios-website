import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import Media from '../ui/Media';
import Icon from '../ui/Icon';
import Button from '../ui/Button';
import { fadeUp, stagger } from '../../lib/motion';
import { SERVICES, serviceItems } from '../../data/services';

export default function ServicesGrid({ head = true, limit }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section id="services" className="section">
      <div className="container-x">
        {head && (
          <SectionHead
            eyebrow="What we do"
            title="Creative that drives *results.*"
            lead="Eight divisions that cover every stage of a brand: how it looks, how it is seen, how it sells and how it runs. Pick one, or let us connect them all."
          />
        )}
        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {list.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
        </motion.div>
        {head && (
          <div className="mt-14 text-center">
            <Button to="/services" variant="ghost">Explore all services</Button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ServiceCard({ s, i = 0 }) {
  return (
    <motion.article variants={fadeUp} custom={i % 4}>
      <Link to={`/services/${s.slug}`} className="group block h-full">
        <div className="glass flex h-full flex-col overflow-hidden p-2 transition-all duration-700 ease-expo group-hover:-translate-y-2 group-hover:border-white/30">
          <Media src={s.image} alt={s.title} width={700} sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw" className="aspect-[4/3] rounded-[22px]" imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-110">
            <span className="absolute left-4 top-4 rounded-pill bg-night/60 px-3 py-1 font-mono text-[11px] text-snow/80 backdrop-blur-md">{s.n}</span>
            <span className="absolute right-4 top-4 grid h-10 w-10 -rotate-45 place-items-center rounded-full bg-lime text-night opacity-0 transition-all duration-500 ease-expo group-hover:rotate-0 group-hover:opacity-100">
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </Media>
          <div className="flex flex-1 flex-col p-5 pt-6">
            <div className="flex items-center gap-2 text-lime"><Icon name={s.icon} className="h-4 w-4" /></div>
            <h3 className="h3 mt-3">{s.title}</h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/60">{s.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5 pt-1">
              {serviceItems(s).slice(0, 3).map((t) => (
                <li key={t} className="rounded-pill border border-white/10 px-2.5 py-1 font-mono text-[10.5px] text-white/50">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
