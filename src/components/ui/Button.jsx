import { Link } from 'react-router-dom';
import Icon from './Icon';

// Full class names so Tailwind keeps them in the build.
const VARIANTS = { lime: 'btn-lime', white: 'btn-white', ghost: 'btn-ghost' };

/** Pill button. Internal paths use the router, external URLs open in a new tab. */
export default function Button({ to, href, variant = 'lime', icon = 'arrow', children, className = '', ...rest }) {
  const cls = `${VARIANTS[variant] ?? VARIANTS.lime} group ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="relative grid h-5 w-5 place-items-center overflow-hidden">
          <Icon name={icon} className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-5" />
          <Icon name={icon} className="absolute h-4 w-4 -translate-x-5 transition-transform duration-500 ease-expo group-hover:translate-x-0" />
        </span>
      )}
    </>
  );
  const url = to ?? href;
  if (url && /^(https?:|mailto:|tel:)/.test(url))
    return <a href={url} className={cls} target={url.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...rest}>{inner}</a>;
  if (url) return <Link to={url} className={cls} {...rest}>{inner}</Link>;
  return <button type="button" className={cls} {...rest}>{inner}</button>;
}
