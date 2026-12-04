/*
 * Logo intro animation (brand bible: logoAnimated).
 * 8 strokes pop in while the burst spins 315°, the burst slides left,
 * "Hytham" then "Studios" rise, then a soft shine. About 3.2 s.
 */
import { useEffect, useId, useState } from 'react';
import raw from '../../assets/logo-animated.svg?raw';

export default function AnimatedLogo({ className = 'w-72', play = true, tone = 'white' }) {
  const uid = useId().replace(/:/g, '');
  const [key, setKey] = useState(0);
  // Unique clip-path ids so several logos can live on one page.
  const html = raw.replace(/al2([ab])/g, `al${uid}$1`).replace('class="anim-logo"', `class="anim-logo${play ? ' play' : ''}" style="width:100%;height:auto;display:block"`);
  useEffect(() => { if (play) setKey((k) => k + 1); }, [play]);
  return <span key={key} className={`block ${tone === 'black' ? 'text-night' : 'text-white'} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
