import SectionHead from '../ui/SectionHead';
import Accordion from '../ui/Accordion';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import { FAQS } from '../../data/content';
import { bookingHref } from '../../data/site';

export default function FAQ({ items = FAQS, title = 'Questions, *answered*' }) {
  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead align="left" eyebrow="FAQ" title={title} lead="Everything you need to know before we start. Still unsure? Ask us directly." />
          <Reveal delay={0.2} className="glass mt-10 p-7">
            <p className="font-display text-3xl">Still have questions?</p>
            <p className="mt-2 font-mono text-[13px] text-white/55">Book a free 15-minute call and ask us anything.</p>
            <Button to={bookingHref()} className="mt-6">Book a call</Button>
          </Reveal>
        </div>
        <Reveal><Accordion items={items} /></Reveal>
      </div>
    </section>
  );
}
