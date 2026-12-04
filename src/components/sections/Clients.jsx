import Marquee from '../ui/Marquee';
import Reveal from '../ui/Reveal';
import Icon from '../ui/Icon';
import { CLIENTS } from '../../data/site';
import { renderAccent } from '../ui/Title';

/* "Our community" strip: rating badge + infinite client marquee. */
export default function Clients({ title = 'Trusted by brands that want to be *seen*' }) {
  return (
    <section id="community" className="relative border-y border-white/10 bg-ink-12/60 py-14 md:py-16">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <Reveal><h2 className="text-center font-display text-[26px] leading-tight md:text-left md:text-[30px]">{renderAccent(title)}</h2></Reveal>
        <Reveal delay={0.1} className="glass-soft flex items-center gap-4 rounded-pill px-5 py-3">
          <span className="flex gap-0.5 text-lime">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className="h-4 w-4" />)}</span>
          <span className="font-mono text-[12px] uppercase tracking-[.12em] text-white/70">5-star creative partner</span>
        </Reveal>
      </div>
      <Marquee
        className="mt-10"
        speed={35}
        items={[...CLIENTS, ...CLIENTS]}
        render={(name) => (
          <span className="flex items-center gap-12 pr-12 md:gap-16 md:pr-16">
            <span className="whitespace-nowrap text-[26px] font-semibold tracking-[-0.02em] text-white/35 transition-colors duration-300 hover:text-white md:text-[32px]">{name}</span>
            <svg viewBox="-400 -400 800 800" className="h-4 w-4 text-white/20" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="60" strokeLinecap="round">{Array.from({ length: 8 }, (_, k) => <path key={k} transform={`rotate(${k * 45})`} d="M-80 -356 L-45 -240 C-36.5 -209 -24 -190 0 -190 C24 -190 36.5 -209 45 -240 L80 -356" />)}</g></svg>
          </span>
        )}
      />
    </section>
  );
}
