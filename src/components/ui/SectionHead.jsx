import Title from './Title';
import Reveal from './Reveal';

/** Eyebrow + serif title + lead, centred (Burnwe section rhythm) or left. */
export default function SectionHead({ eyebrow, title, lead, align = 'center', className = '', children }) {
  const c = align === 'center';
  return (
    <div className={`${c ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <Reveal className="mb-5"><span className="eyebrow">{eyebrow}</span></Reveal>}
      <Title text={title} />
      {lead && <Reveal delay={0.1}><p className={`lead mt-6 ${c ? 'mx-auto max-w-2xl' : ''}`}>{lead}</p></Reveal>}
      {children}
    </div>
  );
}
