/*
 * Headline with the brand pairing rule: Instrument Serif, ONE word italic + lime.
 * Write the word in *asterisks*:  <Title as="h2" text="Creative that *performs.*" />
 * Use "\n" for a forced line break on larger screens.
 */
import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';

export function renderAccent(text) {
  return text.split(/(\*[^*]+\*|\n)/g).map((part, i) => {
    if (part === '\n') return <br key={i} className="hidden md:block" />;
    if (part.startsWith('*') && part.endsWith('*'))
      return <em key={i} className="font-display italic text-lime">{part.slice(1, -1)}</em>;
    return part;
  });
}

export default function Title({ as = 'h2', text, className = 'h2', animate = true, delay = 0 }) {
  const Tag = motion[as];
  if (!animate) {
    const Plain = as;
    return <Plain className={className}>{renderAccent(text)}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {renderAccent(text)}
    </Tag>
  );
}
