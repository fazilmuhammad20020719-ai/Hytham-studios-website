import { Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Media from '../components/ui/Media';
import Icon from '../components/ui/Icon';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import SectionHead from '../components/ui/SectionHead';
import Workflow from '../components/sections/Workflow';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import FinalCTA from '../components/sections/FinalCTA';
import { ServiceCard } from '../components/sections/ServicesGrid';
import { ProjectCard } from '../components/sections/WorkShowcase';
import { fadeUp, stagger, VIEWPORT, EASE } from '../lib/motion';
import { SERVICES, serviceBySlug } from '../data/services';
import { WORK } from '../data/work';
import { FAQS } from '../data/content';
import { bookingHref } from '../data/site';

const TRACK = { 'digital-marketing': 'Marketing', 'web-design-development': 'Digital', 'software-digital-products': 'Digital' };
const CAT = {
  'branding-creative-design': 'Branding', 'video-production-photography': 'Video', 'motion-graphics-animation': 'Motion', 'digital-marketing': 'Marketing',
  'web-design-development': 'Web', 'software-digital-products': 'Software', 'content-podcast-production': 'Content', 'ai-powered-creative': 'AI',
};

export default function Service() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  useSeo(s?.title, s?.summary);
  if (!s) return <Navigate to="/services" replace />;

  const groups = s.groups ?? [['What’s included', s.items]];
  const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 4);
  const work = [...WORK.filter((w) => w.category === CAT[s.slug]), ...WORK.filter((w) => w.category !== CAT[s.slug])].slice(0, 3);

  return (
    <Page>
      <PageHero crumbs={[['Services', '/services'], [s.short]]} eyebrow={`${s.n} · ${s.title}`} title={s.headline} lead={s.summary}>
        <Button to={bookingHref()}>Book a FREE call</Button>
        <Button to="/work" variant="ghost" icon="arrowUpRight">See our work</Button>
      </PageHero>

      {/* Feature media: swap for a showreel later (add video in data/services.js) */}
      <section className="pb-8">
        <div className="container-x">
          <motion.div initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.5 }} className="glass p-2">
            <Media src={s.image} video={s.video} alt={s.title} eager width={1800} sizes="100vw" className="aspect-[16/10] rounded-[22px] md:aspect-[21/9]">
              <div className="absolute bottom-5 left-5 flex items-center gap-3 md:bottom-8 md:left-8">
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-lime text-night">
                  <span className="absolute inset-0 animate-pulseRing rounded-full bg-lime/50" />
                  <Icon name={s.icon} className="relative h-5 w-5" />
                </span>
                <span className="font-mono text-[12px] uppercase tracking-[.12em] text-snow/85">{s.title}</span>
              </div>
            </Media>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead align="left" eyebrow="Overview" title="What we *do*" lead={s.intro} />
            <Reveal delay={0.2} className="mt-8"><Button to="/contact" variant="white">Get a proposal</Button></Reveal>
          </div>
          <div className="space-y-10">
            {groups.map(([g, items]) => (
              <Reveal key={g}>
                <p className="eyebrow mb-5">{g}</p>
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {items.map((t, i) => (
                    <li key={t} className="group flex items-center justify-between gap-6 py-5">
                      <span className="flex items-baseline gap-5">
                        <span className="font-mono text-[11px] text-white/30">{String(i + 1).padStart(2, '0')}</span>
                        <span className="text-[18px] font-medium transition-transform duration-500 ease-expo group-hover:translate-x-2 md:text-[22px]">{t}</span>
                      </span>
                      <Icon name="check" className="h-4 w-4 text-lime" />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x">
          <SectionHead eyebrow="What you walk away with" title="Built for *results*" />
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={VIEWPORT} className="mt-14 grid gap-5 md:grid-cols-3">
            {s.outcomes.map(([t, d], i) => (
              <motion.div key={t} variants={fadeUp} custom={i} className="glass p-8 md:p-10">
                <span className="font-display text-[64px] leading-none text-lime">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-8">{t}</h3>
                <p className="mt-3 font-mono text-[13.5px] leading-[1.75] text-white/55">{d}</p>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {s.gallery.map((g, i) => (
              <Reveal key={g + i} delay={i * 0.08}>
                <Media src={g} alt="" width={900} className="aspect-[4/3] rounded-card" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Workflow initial={TRACK[s.slug] ?? 'Creative'} />

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Related work" title="See it in *action*" />
          <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="mt-14 grid gap-5 md:grid-cols-3">
            {work.map((w, i) => <ProjectCard key={w.slug} w={w} i={i} />)}
          </motion.div>
        </div>
      </section>

      <Testimonials />
      <FAQ items={FAQS.slice(1, 7)} />

      <section className="section pt-0">
        <div className="container-x">
          <SectionHead eyebrow="More from Hytham" title="Pair it with *more*" />
          <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((r, i) => <ServiceCard key={r.slug} s={r} i={i} />)}
          </motion.div>
        </div>
      </section>

      <FinalCTA title={`Ready to start your *${ctaWord(s.short)}* project?`} />
    </Page>
  );
}

const ctaWord = (short) => {
  const w = short.split(' ')[0];
  return w === w.toUpperCase() ? w : w.toLowerCase();
};
