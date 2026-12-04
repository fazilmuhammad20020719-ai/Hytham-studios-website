import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import PageHero from '../components/sections/PageHero';
import Media from '../components/ui/Media';
import Reveal from '../components/ui/Reveal';
import Icon from '../components/ui/Icon';
import SectionHead from '../components/ui/SectionHead';
import FinalCTA from '../components/sections/FinalCTA';
import { PostCard } from './Insights';
import { EASE } from '../lib/motion';
import { POSTS, postBySlug, formatDate } from '../data/posts';

export default function Post() {
  const { slug } = useParams();
  const p = postBySlug(slug);
  useSeo(p?.title, p?.excerpt);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  if (!p) return <Navigate to="/insights" replace />;
  const related = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <Page>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-lime" />
      <PageHero crumbs={[['Insights', '/insights'], [p.category]]} eyebrow={`${formatDate(p.date)} · ${p.read} read`} title={p.title} lead={p.excerpt} />

      <section className="pb-16">
        <div className="container-x">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease: EASE, delay: 0.5 }} className="glass p-2">
            <Media src={p.cover} alt="" eager width={1800} sizes="100vw" className="aspect-[16/9] rounded-[22px] md:aspect-[21/9]" />
          </motion.div>
        </div>
      </section>

      <article className="pb-24">
        <div className="container-x grid gap-12 lg:grid-cols-[200px_1fr_200px]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-4 font-mono text-[12px] text-white/45">
              <p className="eyebrow">Written by</p>
              <p className="text-white/80">Hytham Studios team</p>
              <Link to="/insights" className="ulink inline-flex items-center gap-2 hover:text-white"><Icon name="arrow" className="h-3.5 w-3.5 rotate-180" />All insights</Link>
            </div>
          </aside>
          <div className="mx-auto w-full max-w-[720px]">
            {p.body.map(([type, val], i) => (
              <Reveal key={i} y={20} amount={0.3}>
                {type === 'p' && <p className="mb-6 text-[17.5px] leading-[1.85] text-white/75">{val}</p>}
                {type === 'h' && <h2 className="mb-5 mt-12 font-display text-[34px] leading-tight md:text-[40px]">{val}</h2>}
                {type === 'list' && (
                  <ul className="mb-8 space-y-3">
                    {val.map((li) => (
                      <li key={li} className="flex gap-4 text-[17px] leading-[1.7] text-white/75">
                        <span className="mt-[.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />{li}
                      </li>
                    ))}
                  </ul>
                )}
                {type === 'quote' && (
                  <blockquote className="glass my-10 p-8 font-display text-[28px] leading-[1.25] md:text-[34px]">
                    <Icon name="spark" className="mb-4 h-6 w-6 text-lime" />“{val}”
                  </blockquote>
                )}
              </Reveal>
            ))}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
              <Link to="/insights" className="btn-ghost"><Icon name="arrow" className="h-4 w-4 rotate-180" />All insights</Link>
              <span className="chip">{p.category}</span>
            </div>
          </div>
        </div>
      </article>

      <section className="section pt-0">
        <div className="container-x">
          <SectionHead eyebrow="Keep reading" title="More *insights*" />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => <Reveal key={r.slug} delay={i * 0.08}><PostCard p={r} /></Reveal>)}
          </div>
        </div>
      </section>
      <FinalCTA />
    </Page>
  );
}
