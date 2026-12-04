import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHead from '../ui/SectionHead';
import Icon from '../ui/Icon';
import { EASE } from '../../lib/motion';
import { PROCESS } from '../../data/content';

/* Tabbed process: pills switch the track, steps cross-fade in a stagger. */
export default function Workflow({ initial = 'Creative' }) {
  const tabs = Object.keys(PROCESS);
  const [tab, setTab] = useState(initial);
  return (
    <section id="process" className="section">
      <div className="container-x">
        <SectionHead
          eyebrow="How we work"
          title="A clear process, from brief to *results*"
          lead="A managed process with a dedicated lead, clear milestones and revisions built into every stage."
        />

        <div role="tablist" aria-label="Process type" className="glass-soft mx-auto mt-12 flex w-fit gap-1 rounded-pill p-1">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`relative rounded-pill px-4 py-2.5 text-[14px] font-medium transition-colors sm:px-6 ${tab === t ? 'bg-lime text-night' : 'text-white/65 hover:text-white'}`}
            >
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block">
            <motion.div key={tab} className="h-full origin-left bg-lime" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.ol
              key={tab}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } }, exit: { opacity: 0, transition: { duration: 0.2 } } }}
            >
              {PROCESS[tab].map((s, i) => (
                <motion.li
                  key={s.title}
                  variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
                  className="relative"
                >
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-ink font-mono text-sm text-lime">{String(i + 1).padStart(2, '0')}</span>
                  <div className="glass mt-5 p-6 transition-transform duration-700 ease-expo hover:-translate-y-1.5">
                    <Icon name={s.icon} className="h-5 w-5 text-white/50" />
                    <h3 className="h3 mt-6">{s.title}</h3>
                    <p className="mt-2.5 font-mono text-[13px] leading-[1.7] text-white/55">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
