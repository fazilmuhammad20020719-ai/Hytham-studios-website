import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Reveal from '../components/ui/Reveal';
import { SITE } from '../data/site';

/* Template legal copy. Have it reviewed for your jurisdiction before launch. */
const DOCS = {
  privacy: {
    title: 'Privacy *Policy*',
    lead: 'How we collect, use and protect your information when you use this website or work with us.',
    sections: [
      ['Who we are', `${SITE.name} is a creative marketing agency. This policy explains how we handle personal information collected through ${SITE.domain} and in the course of our work.`],
      ['What we collect', 'Details you give us when you contact us (such as your name, email, phone number, company and project details), and basic technical data such as browser type and pages visited, collected through cookies or analytics if enabled.'],
      ['How we use it', 'To reply to enquiries, prepare proposals, deliver our services, send updates you have asked for, and improve our website. We do not sell your personal information.'],
      ['Sharing', 'We only share information with trusted providers that help us run our business (for example email, hosting and project tools), under appropriate confidentiality terms, or when required by law.'],
      ['Retention', 'We keep personal information only as long as needed for the purposes above or as required by law, then delete or anonymise it.'],
      ['Your rights', `You can ask to access, correct or delete your personal information, or object to how we use it, by emailing ${SITE.email}.`],
      ['Cookies', 'This site uses only essential storage by default. If analytics are added, we will ask for your consent where required.'],
      ['Changes', 'We may update this policy from time to time. The latest version is always on this page.'],
    ],
  },
  terms: {
    title: 'Terms & *Conditions*',
    lead: 'The terms that apply when you use this website. Project work is covered by a separate agreement.',
    sections: [
      ['Using this website', `By using ${SITE.domain} you agree to these terms. If you do not agree, please do not use the site.`],
      ['Our content', `All content on this site, including text, graphics, logos, images and video, belongs to ${SITE.name} or its licensors and may not be copied or reused without permission.`],
      ['Client work', 'Work shown on this site is displayed with permission. Rights in client work are set out in each client agreement.'],
      ['Projects and quotes', 'Information on this site is general and does not form an offer. Every project is governed by a written proposal and agreement.'],
      ['Links', 'This site may link to other websites. We are not responsible for their content or practices.'],
      ['Liability', 'We work hard to keep this site accurate and available, but it is provided "as is" without warranties. To the extent allowed by law, we are not liable for losses arising from its use.'],
      ['Contact', `Questions about these terms? Email ${SITE.email}.`],
    ],
  },
};

export default function Legal({ kind }) {
  const d = DOCS[kind];
  useSeo(d.title.replace(/\*/g, ''), d.lead);
  return (
    <Page>
      <PageHero crumbs={[[d.title.replace(/\*/g, '')]]} eyebrow="Legal" title={d.title} lead={d.lead} />
      <section className="pb-28">
        <div className="container-x">
          <div className="glass mx-auto max-w-3xl p-7 md:p-12">
            <p className="font-mono text-[12px] text-white/45">Last updated: {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
            {d.sections.map(([h, t], i) => (
              <Reveal key={h} y={16} className="mt-10">
                <h2 className="flex items-baseline gap-4 text-[20px] font-semibold"><span className="font-mono text-[12px] text-lime">{String(i + 1).padStart(2, '0')}</span>{h}</h2>
                <p className="mt-3 pl-9 leading-[1.8] text-white/65">{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
