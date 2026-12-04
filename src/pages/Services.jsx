import { Link } from 'react-router-dom';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Media from '../components/ui/Media';
import Icon from '../components/ui/Icon';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import Workflow from '../components/sections/Workflow';
import FAQ from '../components/sections/FAQ';
import FinalCTA from '../components/sections/FinalCTA';
import Clients from '../components/sections/Clients';
import { SERVICES, serviceItems } from '../data/services';
import { bookingHref } from '../data/site';

export default function Services() {
  useSeo('Services', 'Eight creative, digital and marketing divisions under one roof.');
  return (
    <Page>
      <PageHero
        crumbs={[['Services']]}
        eyebrow="Eight divisions · one team"
        title="Everything your brand needs, *connected.*"
        lead="Brand, video, motion, marketing, web, software, content and AI. Hire one division or let one team run it all, so every piece looks and works together."
      >
        <Button to={bookingHref()}>Book a FREE call</Button>
        <Button to="#list" variant="ghost" icon="arrowDown">Browse services</Button>
      </PageHero>
      <Clients title="One partner instead of *four* suppliers" />

      <section id="list" className="section">
        <div className="container-x space-y-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} amount={0.15}>
              <Link to={`/services/${s.slug}`} className="glass group grid items-stretch gap-2 overflow-hidden p-2 transition-colors duration-500 hover:border-white/30 lg:grid-cols-[.9fr_1.1fr]">
                <Media src={s.image} alt={s.title} width={1000} className={`aspect-[16/10] rounded-[22px] lg:aspect-auto lg:min-h-[320px] lg:[&_img]:absolute lg:[&_img]:inset-0 ${i % 2 ? 'lg:order-2' : ''}`} imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-105" />
                <div className="flex flex-col justify-center gap-7 p-6 md:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-3 font-mono text-[12px] text-white/45"><span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-night"><Icon name={s.icon} className="h-4 w-4" /></span>{s.n} / 08</span>
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-night"><Icon name="arrowUpRight" className="h-4 w-4" /></span>
                    </div>
                    <h2 className="mt-6 font-display text-[30px] leading-[1.08] md:text-[42px]">{s.title}</h2>
                    <p className="mt-4 max-w-xl text-white/65">{s.summary}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {serviceItems(s).map((t) => <li key={t} className="chip !normal-case !tracking-normal">{t}</li>)}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Workflow />
      <FAQ />
      <FinalCTA />
    </Page>
  );
}
