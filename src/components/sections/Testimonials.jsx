import { useRef } from 'react';
import SectionHead from '../ui/SectionHead';
import Media from '../ui/Media';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import { TESTIMONIALS } from '../../data/content';

/* Swipeable testimonial rail (scroll-snap), arrow buttons on desktop. */
// Lines the rail up with the page container, then lets it bleed off the right edge.
const PAD = 'max(1.25rem, calc((100vw - 1340px) / 2 + 2.5rem))';

export default function Testimonials() {
  const rail = useRef(null);
  const nudge = (dir) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * (el.firstElementChild?.offsetWidth ?? 400) * 1.05, behavior: 'smooth' });
  };
  return (
    <section className="on-dark section overflow-hidden bg-ink">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHead align="left" eyebrow="Client words" title="What clients say about *working* with us" lead="Need more proof? We will happily connect you with the people we have worked with." />
          <div className="flex gap-3">
            {[-1, 1].map((d) => (
              <button key={d} type="button" onClick={() => nudge(d)} aria-label={d < 0 ? 'Previous' : 'Next'} className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-all duration-500 ease-expo hover:border-lime hover:bg-lime hover:text-night">
                <Icon name="arrow" className={`h-4 w-4 ${d < 0 ? 'rotate-180' : ''}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <Reveal>
        <div ref={rail} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4" style={{ paddingInline: PAD, scrollPaddingInline: PAD }}>
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="glass flex w-[86vw] shrink-0 snap-start flex-col p-7 transition-transform duration-700 ease-expo hover:-translate-y-2 sm:w-[440px] md:p-9">
              <Icon name="spark" className="h-6 w-6 text-lime" />
              <blockquote className="mt-6 flex-1 font-display text-[24px] leading-[1.25] md:text-[28px]">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <Media src={t.image} alt="" width={160} sizes="56px" className="h-14 w-14 shrink-0 rounded-full" grade={false} />
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="font-mono text-[12px] text-white/50">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
