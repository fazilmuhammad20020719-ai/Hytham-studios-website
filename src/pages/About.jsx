import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import SectionHead from '../components/ui/SectionHead';
import Media from '../components/ui/Media';
import Reveal from '../components/ui/Reveal';
import Icon from '../components/ui/Icon';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import Numbers from '../components/sections/Numbers';
import Industries from '../components/sections/Industries';
import FinalCTA from '../components/sections/FinalCTA';
import { fadeUp, stagger, VIEWPORT } from '../lib/motion';
import { VALUES } from '../data/content';
import { SERVICES } from '../data/services';
import { bookingHref } from '../data/site';

const PILLARS = [
  ['Vision', 'Where we are going', 'To be the one creative and marketing partner businesses trust to build, launch and grow their brand.'],
  ['Mission', 'What we do every day', 'Give every business complete creative, digital and marketing solutions under one roof, with clear strategy, standout creative and real results.'],
  ['Promise', 'What clients get', 'Ideas. Made Visible.'],
];

const AUDIENCE = [
  ['The growing business', 'One partner for brand, content, ads and website, instead of juggling freelancers.'],
  ['The marketing team', 'Extra creative hands for video, design, campaigns and reporting when the calendar is full.'],
  ['The new brand', 'Identity, website, launch content and first ads, built before day one.'],
  ['The corporate team', 'Polished films, events, websites and business systems that work at scale.'],
];

export default function About() {
  useSeo('About', 'Hytham Studios is a creative marketing agency giving businesses complete creative, digital and marketing solutions.');
  return (
    <Page>
      <PageHero
        crumbs={[['About']]}
        eyebrow="About Hytham Studios"
        title="We make ideas *visible.*"
        lead="Hytham Studios is a creative marketing agency that gives businesses complete creative, digital and marketing solutions, from brand and video to campaigns, websites and software."
      />

      <section className="pb-24 md:pb-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="glass p-2"><Media src="studio" alt="The Hytham Studios team at work" eager width={1400} className="aspect-[4/3.6] rounded-[22px]" /></div>
            <div className="glass glass-blur absolute -bottom-8 right-4 flex items-center gap-4 p-5 sm:-right-6">
              <Logo variant="symbol" className="w-10" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[.14em] text-white/50">One team</p>
                <p className="font-display text-2xl leading-none">Eight divisions</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHead align="left" eyebrow="Our story" title="One partner, *every* piece connected" />
            <Reveal delay={0.1} className="mt-6 space-y-5 text-[16.5px] leading-[1.8] text-white/70">
              <p>Most businesses build their marketing one supplier at a time: a designer for the logo, a crew for the video, a freelancer for the ads and a company for the website. Each piece looks a little different, and nobody owns the result.</p>
              <p>We built Hytham Studios to fix that. Designers, filmmakers and animators work beside marketers, developers and AI specialists, so a business gets one team, one plan and one consistent brand across every channel.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-4">
              <Button to={bookingHref()}>Work with us</Button>
              <Button to="/services" variant="ghost">Our services</Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x">
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={VIEWPORT} className="grid gap-5 md:grid-cols-3">
            {PILLARS.map(([k, sub, text], i) => (
              <motion.div key={k} variants={fadeUp} custom={i} className={`glass flex flex-col p-8 md:p-10 ${i === 2 ? 'md:bg-lime/[.06]' : ''}`}>
                <p className="eyebrow">{k} · {sub}</p>
                <p className={`mt-8 font-display leading-[1.15] ${i === 2 ? 'text-[48px] md:text-[56px]' : 'text-[28px] md:text-[32px]'}`}>
                  {i === 2 ? <>Ideas. Made <em className="text-lime">Visible.</em></> : text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="What we stand for" title="Five values, *every* project" />
          <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
            {VALUES.map(([t, d], i) => (
              <Reveal key={t} className="group grid items-baseline gap-3 py-8 md:grid-cols-[120px_1fr_1.3fr] md:gap-10 md:py-10">
                <span className="font-mono text-[12px] text-white/35">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-[44px] leading-none transition-colors duration-500 group-hover:text-lime md:text-[64px]">{t}</h3>
                <p className="font-mono text-[14px] leading-[1.8] text-white/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Eight divisions" title="Creative, digital and marketing, *under one roof*" />
          <motion.div variants={stagger(0.06)} initial="hidden" whileInView="show" viewport={VIEWPORT} className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <motion.div key={s.slug} variants={fadeUp} custom={i % 4}>
                <Link to={`/services/${s.slug}`} className="glass-soft group flex h-full items-center gap-4 p-5 transition-all duration-500 hover:border-lime/50 hover:bg-white/[.06]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-panel bg-white/[.06] text-lime transition-colors group-hover:bg-lime group-hover:text-night"><Icon name={s.icon} className="h-5 w-5" /></span>
                  <span className="text-[15px] font-medium leading-snug">{s.title}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHead align="left" eyebrow="Who we work with" title="Businesses ready to *grow*" lead="From small businesses to corporates, in every industry. If you want a long-term creative and marketing partner, we should talk." />
          <div className="grid gap-4 sm:grid-cols-2">
            {AUDIENCE.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="glass p-7">
                <Icon name="users" className="h-5 w-5 text-lime" />
                <h3 className="h3 mt-6">{t}</h3>
                <p className="mt-2 font-mono text-[13px] leading-[1.7] text-white/55">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Numbers />
      <Industries />
      <FinalCTA />
    </Page>
  );
}
