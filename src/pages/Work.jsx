import { useState } from 'react';
import { motion } from 'framer-motion';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import { ProjectCard } from '../components/sections/WorkShowcase';
import Clients from '../components/sections/Clients';
import Numbers from '../components/sections/Numbers';
import FinalCTA from '../components/sections/FinalCTA';
import { EASE } from '../lib/motion';
import { WORK, WORK_FILTERS } from '../data/work';

export default function Work() {
  useSeo('Work', 'Selected branding, video, marketing, web and software projects by Hytham Studios.');
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? WORK : WORK.filter((w) => w.category === filter);

  return (
    <Page>
      <PageHero crumbs={[['Work']]} eyebrow="Portfolio" title="Ideas, made *visible.*" lead="Brand identities, films, campaigns, websites and products, made for businesses across every industry." />

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="sticky top-[84px] z-20 -mx-2 mb-10 overflow-x-auto px-2 no-scrollbar">
            <div role="tablist" aria-label="Filter work" className="glass-soft mx-auto flex w-max gap-1 rounded-pill bg-ink/70 p-1 backdrop-blur-xl">
              {WORK_FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`relative rounded-pill px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${filter === f ? 'bg-lime text-night' : 'text-white/65 hover:text-white'}`}
                >
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </div>

          <div key={filter} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((w, i) => (
              <motion.div
                key={w.slug}
                initial={{ opacity: 0, scale: 0.96, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
              >
                <ProjectCard w={w} />
              </motion.div>
            ))}
          </div>
          {list.length === 0 && (
            <p className="py-20 text-center font-mono text-white/50">New {filter.toLowerCase()} projects are on the way.</p>
          )}
        </div>
      </section>

      <Numbers />
      <Clients />
      <FinalCTA />
    </Page>
  );
}
