import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';

/** Fade + rise into view once. The one shared reveal wrapper. */
export default function Reveal({ as = 'div', children, delay = 0, y = 30, className, amount = 0.2, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
