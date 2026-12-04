import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Media from '../components/ui/Media';
import Icon from '../components/ui/Icon';
import Reveal from '../components/ui/Reveal';
import FinalCTA from '../components/sections/FinalCTA';
import { EASE } from '../lib/motion';
import { POSTS, formatDate } from '../data/posts';

export default function Insights() {
  useSeo('Insights', 'Ideas and practical guides on branding, video, marketing, web and AI from Hytham Studios.');
  const cats = ['All', ...new Set(POSTS.map((p) => p.category))];
  const [cat, setCat] = useState('All');
  const [featured, ...rest] = POSTS;
  const list = cat === 'All' ? rest : POSTS.filter((p) => p.category === cat);

  return (
    <Page>
      <PageHero crumbs={[['Insights']]} eyebrow="Insights" title="Notes on making brands *visible*" lead="Practical ideas on branding, video, marketing, websites and AI for businesses that want to grow." />

      <section className="pb-16">
        <div className="container-x">
          <Reveal>
            <Link to={`/insights/${featured.slug}`} className="glass group grid items-stretch gap-2 overflow-hidden p-2 lg:grid-cols-[1.3fr_1fr]">
              <Media src={featured.cover} alt="" eager width={1400} className="aspect-[16/10] rounded-[22px] lg:aspect-auto lg:min-h-[420px]" imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-105" />
              <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
                <div>
                  <div className="flex items-center gap-3"><span className="chip !border-lime/40 !text-lime">Featured</span><span className="chip">{featured.category}</span></div>
                  <h2 className="mt-6 font-display text-[34px] leading-[1.08] md:text-[46px]">{featured.title}</h2>
                  <p className="mt-4 text-white/65">{featured.excerpt}</p>
                </div>
                <div className="flex items-center justify-between font-mono text-[12px] text-white/45">
                  <span>{formatDate(featured.date)} · {featured.read} read</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-night transition-transform duration-500 ease-expo group-hover:rotate-45"><Icon name="arrowUpRight" className="h-4 w-4" /></span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="no-scrollbar -mx-2 mb-10 overflow-x-auto px-2">
            <div role="tablist" aria-label="Filter insights" className="glass-soft flex w-max gap-1 rounded-pill p-1">
              {cats.map((c) => (
                <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`relative rounded-pill px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${cat === c ? 'bg-lime text-night' : 'text-white/65 hover:text-white'}`}>
                  <span className="relative">{c}</span>
                </button>
              ))}
            </div>
          </div>
          <div key={cat} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <motion.div key={p.slug} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}>
                <PostCard p={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </Page>
  );
}

export function PostCard({ p }) {
  return (
    <Link to={`/insights/${p.slug}`} className="glass group flex h-full flex-col overflow-hidden p-2 transition-all duration-700 ease-expo hover:-translate-y-2 hover:border-white/30">
      <Media src={p.cover} alt="" width={800} className="aspect-[16/10] rounded-[22px]" imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-105">
        <span className="absolute left-4 top-4 rounded-pill bg-night/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[.12em] text-snow/85 backdrop-blur-md">{p.category}</span>
      </Media>
      <div className="flex flex-1 flex-col p-5 pt-6">
        <h3 className="font-display text-[26px] leading-[1.12]">{p.title}</h3>
        <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-white/60">{p.excerpt}</p>
        <p className="mt-6 flex items-center justify-between font-mono text-[12px] text-white/45">
          <span>{formatDate(p.date)} · {p.read}</span>
          <Icon name="arrowUpRight" className="h-4 w-4 text-white/60 transition-all duration-500 group-hover:rotate-45 group-hover:text-lime" />
        </p>
      </div>
    </Link>
  );
}
