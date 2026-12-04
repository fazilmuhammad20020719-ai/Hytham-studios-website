import Title from '../ui/Title';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { bookingHref } from '../../data/site';

export default function FinalCTA({
  title = 'Let’s make your idea *visible.*',
  text = 'Tell us about your brand and goals, and we will handle everything from strategy to final delivery. Start with a free 15-minute intro call. No pitch, just clarity on what will work best for you.',
}) {
  return (
    <section className="section pt-8">
      <div className="container-x">
        <div className="on-dark glass relative overflow-hidden px-6 py-20 text-center md:px-16 md:py-28">
          <div className="beam" />
          <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_100%,#000,transparent_70%)]" />
          <div className="relative">
            <Reveal><span className="eyebrow">Start a project</span></Reveal>
            <Title text={title} className="display mx-auto mt-6 max-w-4xl text-[44px] sm:text-[64px] lg:text-[88px]" />
            <Reveal delay={0.1}><p className="lead mx-auto mt-6 max-w-2xl">{text}</p></Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-4">
              <Button to={bookingHref()}>Book a free intro call</Button>
              <Button to="/work" variant="ghost" icon="arrowUpRight">See our work</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
