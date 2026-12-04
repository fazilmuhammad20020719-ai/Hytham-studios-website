import Counter from '../ui/Counter';
import Title from '../ui/Title';
import Reveal from '../ui/Reveal';
import { NUMBERS } from '../../data/content';

export default function Numbers() {
  return (
    <section className="on-dark relative overflow-hidden border-y border-white/10 bg-ink-12 py-24 md:py-28">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-x relative grid items-end gap-12 lg:grid-cols-[1fr_2fr]">
        <Title text="Our numbers speak for *themselves*" className="h2 max-w-sm" />
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {NUMBERS.map((n, i) => (
            <Reveal key={n.label} delay={i * 0.1} className="px-0 py-6 sm:px-8 sm:py-0">
              <Counter value={n.value} suffix={n.suffix} className="font-display text-[88px] leading-none md:text-[112px]" />
              <p className="mt-3 font-mono text-[12px] uppercase tracking-[.14em] text-white/55">{n.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
