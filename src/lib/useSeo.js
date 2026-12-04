import { useEffect } from 'react';
import { SITE } from '../data/site';

/** Sets the document title and meta description for a page. */
export default function useSeo(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE.name}` : `${SITE.name} · Creative Marketing Agency`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description || SITE.description);
  }, [title, description]);
}
