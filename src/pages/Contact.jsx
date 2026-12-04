import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Reveal from '../components/ui/Reveal';
import Icon from '../components/ui/Icon';
import SmartLink from '../components/ui/SmartLink';
import TalkCTA from '../components/sections/TalkCTA';
import Clients from '../components/sections/Clients';
import FAQ from '../components/sections/FAQ';
import { EASE } from '../lib/motion';
import { SITE, whatsappHref, bookingHref } from '../data/site';
import { SERVICES } from '../data/services';
import { FAQS } from '../data/content';

const BUDGETS = ['Not sure yet', 'Under $2,000', '$2,000 – $5,000', '$5,000 – $15,000', '$15,000+', 'Monthly retainer'];

/*
 * The form has no backend yet: on submit it opens the visitor's email app with
 * the brief filled in. To collect submissions instead, point `ENDPOINT` at a
 * form service (Formspree, Basin, Web3Forms…) and it will POST JSON there.
 */
const ENDPOINT = '';

export default function Contact() {
  useSeo('Contact', 'Tell us about your project. Free 15-minute intro call, WhatsApp or email.');
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const toggle = (t) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    data.services = picked.join(', ');
    setStatus('sending');
    try {
      if (ENDPOINT) {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('send failed');
      } else {
        const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || '-'}\nServices: ${data.services || '-'}\nBudget: ${data.budget}\n\n${data.message}`;
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      }
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Page>
      <PageHero
        crumbs={[['Contact']]}
        eyebrow="Start a project"
        title="Let’s make something *visible.*"
        lead="Tell us about your business and what you want to achieve. We reply within one working day, usually much sooner."
      />

      <section className="pb-24 md:pb-32">
        <div className="container-x grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="glass p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="py-16 text-center">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-lime text-night"><Icon name="check" className="h-7 w-7" strokeWidth={3} /></span>
                  <h2 className="h2 mt-8">Thank <em className="text-lime">you.</em></h2>
                  <p className="lead mx-auto mt-4 max-w-md">{ENDPOINT ? 'Your brief is with us. We will reply within one working day.' : 'Your email app should open with the brief filled in. Just press send, and we will reply within one working day.'}</p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-8">Send another brief</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -10 }} className="grid gap-6">
                  <div>
                    <h2 className="font-display text-[30px] leading-tight md:text-[36px]">Tell us about your <em className="text-lime">project</em></h2>
                    <p className="mt-2 font-mono text-[13px] text-white/50">Fields marked * are required.</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name *" name="name" required autoComplete="name" />
                    <Field label="Email *" name="email" type="email" required autoComplete="email" />
                    <Field label="Company" name="company" autoComplete="organization" />
                    <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
                  </div>
                  <fieldset>
                    <legend className="mb-3 font-mono text-[12px] uppercase tracking-[.12em] text-white/55">What do you need?</legend>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((s) => {
                        const on = picked.includes(s.short);
                        return (
                          <button key={s.slug} type="button" aria-pressed={on} onClick={() => toggle(s.short)} className={`rounded-pill border px-4 py-2 text-[13.5px] transition-all duration-300 ${on ? 'border-lime bg-lime text-night' : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'}`}>
                            {s.short}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                  <label className="grid gap-2">
                    <span className="font-mono text-[12px] uppercase tracking-[.12em] text-white/55">Budget</span>
                    <select name="budget" defaultValue={BUDGETS[0]} className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_16px_center] bg-no-repeat">
                      {BUDGETS.map((b) => <option key={b} className="bg-ink">{b}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="font-mono text-[12px] uppercase tracking-[.12em] text-white/55">Your project *</span>
                    <textarea name="message" required rows={5} placeholder="What are you working on, and what would success look like?" className="input resize-y" />
                  </label>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[12px] text-white/40">We never share your details.</p>
                    <button type="submit" disabled={status === 'sending'} className="btn-lime group w-full sm:w-auto">
                      {status === 'sending' ? 'Sending…' : 'Send brief'}
                      <Icon name="arrow" className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                    </button>
                  </div>
                  {status === 'error' && <p className="font-mono text-[13px] text-white">Something went wrong. Please email us at <a className="text-lime underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <div className="grid content-start gap-4">
            <ContactCard icon="clock" title="Book a free call" text="15 minutes, no pitch. Just clarity on what will work best." href={bookingHref()} cta="Pick a time" highlight />
            <ContactCard icon="whatsapp" title="WhatsApp" text="Send us your idea. A real person replies, usually within the hour." href={whatsappHref()} cta="Message us" />
            <ContactCard icon="mail" title="Email" text={SITE.email} href={`mailto:${SITE.email}`} cta="Write to us" />
            <Reveal delay={0.2} className="glass-soft p-6">
              <p className="eyebrow">What happens next</p>
              <ol className="mt-5 space-y-4">
                {['We reply within one working day', 'A free 15-minute call about your goals', 'A clear proposal with scope, timeline and price'].map((t, i) => (
                  <li key={t} className="flex gap-4 text-[14.5px] text-white/75">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-[11px] text-lime">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <Clients />
      <TalkCTA />
      <FAQ items={FAQS.slice(2, 8)} />
    </Page>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="grid gap-2">
      <span className="font-mono text-[12px] uppercase tracking-[.12em] text-white/55">{label}</span>
      <input className="input" {...props} />
    </label>
  );
}

function ContactCard({ icon, title, text, href, cta, highlight }) {
  return (
    <Reveal>
      <SmartLink href={href} className={`glass group flex items-start gap-5 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/30 ${highlight ? '!border-lime/40' : ''}`}>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-panel ${highlight ? 'bg-lime text-night' : 'bg-white/[.06] text-lime'}`}><Icon name={icon} className="h-5 w-5" /></span>
        <span className="flex-1">
          <span className="block text-[17px] font-semibold">{title}</span>
          <span className="mt-1 block break-all font-mono text-[13px] text-white/55">{text}</span>
          <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-lime">{cta}<Icon name="arrow" className="h-3.5 w-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-1" /></span>
        </span>
      </SmartLink>
    </Reveal>
  );
}
