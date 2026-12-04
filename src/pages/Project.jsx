import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Media from '../components/ui/Media';
import Reveal from '../components/ui/Reveal';
import Title from '../components/ui/Title';
import Icon from '../components/ui/Icon';
import FinalCTA from '../components/sections/FinalCTA';
import { EASE } from '../lib/motion';
import { WORK, workBySlug } from '../data/work';

export default function Project() {
  const { slug } = useParams();
  const w = workBySlug(slug);
  useSeo(w?.title, w?.challenge);
  if (!w) return <Navigate to="/work" replace />;
  const idx = WORK.indexOf(w);
  const next = WORK[(idx + 1) % WORK.length];

  return (
    <Page>
      <PageHero crumbs={[['Work', '/work'], [w.category]]} eyebrow={w.client} title={w.title} />

      <section className="pb-20">
        <div className="container-x">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease: EASE, delay: 0.5 }} className="glass p-2">
            <Media src={w.cover} video={w.video} alt={w.title} eager width={1800} sizes="100vw" className="aspect-[16/10] rounded-[22px] md:aspect-[21/9]" />
          </motion.div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-panel bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[['Client', w.client], ['Category', w.category], ['Year', w.year], ['Services', w.services.join(', ')]].map(([k, v]) => (
              <div key={k} className="bg-ink p-6">
                <p className="font-mono text-[11px] uppercase tracking-[.14em] text-white/40">{k}</p>
                <p className="mt-2 text-[15px]">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow">The challenge</p>
            <p className="mt-6 font-display text-[30px] leading-[1.2] md:text-[40px]">{w.challenge}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Our solution</p>
            <p className="mt-6 text-[17px] leading-[1.8] text-white/70">{w.solution}</p>
            <ul className="mt-8 flex flex-wrap gap-2">{w.services.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x grid gap-5 md:grid-cols-2">
          <Reveal className="md:col-span-2"><Media src={w.gallery[0]} alt="" width={1800} className="aspect-[16/9] rounded-card" /></Reveal>
          {w.gallery.slice(1).map((g, i) => (
            <Reveal key={g} delay={i * 0.08}><Media src={g} alt="" width={1000} className="aspect-[4/3] rounded-card" /></Reveal>
          ))}
        </div>
      </section>

      <section className="on-dark section border-y border-white/10 bg-ink-12">
        <div className="container-x">
          <Title text="The *outcome*" className="h2 text-center" />
          <div className="mt-14 grid gap-10 text-center sm:grid-cols-3">
            {w.results.map(([n, l], i) => (
              <Reveal key={l} delay={i * 0.1}>
                <p className="font-display text-[80px] leading-none text-lime md:text-[104px]">{n}</p>
                <p className="mt-3 font-mono text-[12px] uppercase tracking-[.14em] text-white/55">{l}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Link to={`/work/${next.slug}`} className="glass group grid items-center gap-2 overflow-hidden p-2 md:grid-cols-2">
            <div className="p-6 md:p-12">
              <p className="eyebrow">Next project</p>
              <p className="mt-5 font-display text-[36px] leading-[1.05] md:text-[56px]">{next.title}</p>
              <span className="mt-8 inline-flex items-center gap-3 font-medium">
                View project
                <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-night transition-transform duration-500 ease-expo group-hover:translate-x-2"><Icon name="arrow" className="h-4 w-4" /></span>
              </span>
            </div>
            <Media src={next.cover} alt="" width={1000} className="aspect-[16/10] rounded-[22px]" imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-105" />
          </Link>
        </div>
      </section>

      <FinalCTA title="Want results like *these?*" />
    </Page>
  );
}
