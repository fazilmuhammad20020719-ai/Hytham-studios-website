import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { EASE } from '../../lib/motion';
import { renderAccent } from '../ui/Title';

/* Inner-page hero: breadcrumb, big serif title, lead, optional actions. */
export default function PageHero({ eyebrow, title, lead, crumbs = [], children, align = 'center' }) {
  const c = align === 'center';
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="beam opacity-80" />
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,#000,transparent_70%)]" />
      <div className={`container-x relative ${c ? 'text-center' : ''}`}>
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className={`flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[.12em] text-white/45 ${c ? 'justify-center' : ''}`}
        >
          <Link to="/" className="hover:text-white">Home</Link>
          {crumbs.map(([label, to]) => (
            <span key={label} className="flex items-center gap-2">
              <span className="text-white/25">/</span>
              {to ? <Link to={to} className="hover:text-white">{label}</Link> : <span className="text-white/70">{label}</span>}
            </span>
          ))}
        </motion.nav>
        {eyebrow && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="eyebrow mt-8">{eyebrow}</motion.p>
        )}
        <motion.h1
          className={`display mt-6 text-[40px] sm:text-[56px] lg:text-[76px] ${c ? 'mx-auto max-w-5xl' : 'max-w-5xl'}`}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
        >
          {renderAccent(title)}
        </motion.h1>
        {lead && (
          <motion.p
            className={`lead mt-7 max-w-2xl ${c ? 'mx-auto' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          >
            {lead}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.65 }} className={`mt-10 flex flex-wrap gap-4 ${c ? 'justify-center' : ''}`}>
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
