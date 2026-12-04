/*
 * Hytham Studios logo. Brand rule: black or white ONLY, never lime.
 * It inherits `color`, so keep it on text-white (dark) or text-ink (light).
 */
import horizontal from '../../assets/logo-horizontal.svg?raw';
import symbol from '../../assets/logo-symbol.svg?raw';

const strip = (s) => s.replace(/\swidth="[^"]*"\s+height="[^"]*"/, ' role="img" aria-label="Hytham Studios" style="width:100%;height:auto;display:block"');
const H = strip(horizontal);
const S = strip(symbol);

export default function Logo({ variant = 'horizontal', className = 'w-36', tone = 'white' }) {
  return (
    <span
      className={`block ${tone === 'black' ? 'text-night' : 'text-white'} ${className}`}
      dangerouslySetInnerHTML={{ __html: variant === 'symbol' ? S : H }}
    />
  );
}
