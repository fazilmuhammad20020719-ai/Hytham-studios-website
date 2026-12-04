import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '../../lib/motion';
import Icon from './Icon';

/** Single-open accordion with animated height. items: [[question, answer], ...] */
export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
            >
              <span className="flex items-baseline gap-4 md:gap-6">
                <span className="font-mono text-xs text-white/35">{String(i + 1).padStart(2, '0')}</span>
                <span className={`text-[17px] font-medium transition-colors duration-300 md:text-xl ${isOpen ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>{q}</span>
              </span>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-expo ${isOpen ? 'rotate-45 border-lime bg-lime text-night' : 'border-white/20 text-white group-hover:border-white/50'}`}>
                <Icon name="plus" className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-7 pl-9 font-mono text-[14px] leading-[1.8] text-white/60 md:pl-12 md:text-[15px]">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
