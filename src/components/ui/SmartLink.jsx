import { Link } from 'react-router-dom';

/** Router link for internal paths, normal anchor for external URLs. */
export default function SmartLink({ href, children, ...rest }) {
  if (href?.startsWith('/')) return <Link to={href} {...rest}>{children}</Link>;
  return <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...rest}>{children}</a>;
}
