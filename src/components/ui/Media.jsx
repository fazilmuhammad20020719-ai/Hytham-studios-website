/*
 * Every image/video placeholder on the site goes through here.
 * - `src`: a key from data/media.js, an Unsplash id or any URL.
 * - `video`: optional mp4/webm URL. When set it autoplays muted and `src` is the poster.
 * Images get a subtle dark grade so photography sits inside the black/lime palette.
 */
import { useState } from 'react';
import { resolveMedia, srcSet } from '../../data/media';

export default function Media({ src, video, alt = '', className = '', imgClassName = '', sizes = '(min-width: 1024px) 50vw, 100vw', width = 1200, eager = false, grade = true, children }) {
  const [failed, setFailed] = useState(false);
  const url = resolveMedia(src, width);

  return (
    <div className={`relative overflow-hidden bg-ink-1a ${className}`}>
      {failed || !url ? (
        <Fallback />
      ) : video ? (
        <video className={`h-full w-full object-cover ${imgClassName}`} src={video} poster={url} autoPlay muted loop playsInline />
      ) : (
        <img
          src={url}
          srcSet={srcSet(src)}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {grade && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/60 via-night/5 to-transparent" />}
      {children}
    </div>
  );
}

/** Branded fallback when an image is missing: burst lines on black. */
function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_120%,rgba(198,244,50,.25),transparent_60%)]">
      <svg viewBox="-400 -400 800 800" className="h-1/3 w-1/3 text-white/15" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round">
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} transform={`rotate(${k * 45})`} d="M-80 -356 L-45 -240 C-36.5 -209 -24 -190 0 -190 C24 -190 36.5 -209 45 -240 L80 -356" />
          ))}
        </g>
      </svg>
    </div>
  );
}
