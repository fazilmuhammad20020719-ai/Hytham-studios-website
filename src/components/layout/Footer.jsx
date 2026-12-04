import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';
import Icon from '../ui/Icon';
import SmartLink from '../ui/SmartLink';
import Reveal from '../ui/Reveal';
import useLocalTime from '../../hooks/useLocalTime';
import { NAV, SITE, whatsappHref } from '../../data/site';
import { SERVICES } from '../../data/services';

function Office({ city, tz, note }) {
  const time = useLocalTime(tz);
  return (
    <div className="glass-soft p-5">
      <p className="font-mono text-[11px] uppercase tracking-[.14em] text-white/45">{note}</p>
      <p className="mt-2 font-display text-3xl">{city}</p>
      <p className="mt-1 flex items-center gap-2 font-mono text-sm text-white/60"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />{time} local time</p>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden border-t border-white/10 bg-ink pt-20 md:pt-28">
      <div className="orb -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2" />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo className="w-44" />
            <p className="mt-6 font-mono text-[13px] leading-relaxed text-white/55">
              A creative marketing agency giving businesses complete creative, digital and marketing solutions under one roof.
            </p>
            <div className="mt-8 grid gap-3">
              {SITE.offices.length ? (
                SITE.offices.map((o) => <Office key={o.city} {...o} />)
              ) : (
                <div className="glass-soft p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[.14em] text-white/45">Studio</p>
                  <p className="mt-2 font-display text-3xl">Working <em className="text-lime">worldwide</em></p>
                  <p className="mt-1 flex items-center gap-2 font-mono text-sm text-white/60"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />Now booking new projects</p>
                </div>
              )}
            </div>
          </div>

          <FooterCol title="Explore">
            {NAV.map((l) => <FooterLink key={l.to} to={l.to}>{l.label}</FooterLink>)}
          </FooterCol>

          <FooterCol title="Services">
            {SERVICES.map((s) => <FooterLink key={s.slug} to={`/services/${s.slug}`}>{s.short}</FooterLink>)}
          </FooterCol>

          <FooterCol title="Contact">
            <li><a className="ulink text-white/70 hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            {SITE.phone && <li><a className="ulink text-white/70 hover:text-white" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></li>}
            <li><SmartLink className="ulink inline-flex items-center gap-2 text-white/70 hover:text-white" href={whatsappHref()}><Icon name="whatsapp" className="h-4 w-4" />WhatsApp us</SmartLink></li>
            <li className="pt-4">
              <div className="flex flex-wrap gap-2">
                {SITE.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="chip transition-colors hover:border-lime hover:text-lime">{s.label}</a>
                ))}
              </div>
            </li>
          </FooterCol>
        </div>

        <Reveal className="mt-20 select-none md:mt-28" y={60}>
          <p aria-hidden="true" className="whitespace-nowrap text-center font-display text-[10.2vw] leading-[.95] tracking-[-0.055em] text-white xl:text-[146px]">
            Ideas, made <em className="text-lime">visible.</em>
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 font-mono text-[12px] text-white/45 md:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="ulink hover:text-white" to="/privacy">Privacy Policy</Link>
            <Link className="ulink hover:text-white" to="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }) {
  return (
    <div>
      <p className="eyebrow mb-6">{title}</p>
      <ul className="space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="ulink text-white/70 transition-colors hover:text-white">{children}</Link>
    </li>
  );
}
