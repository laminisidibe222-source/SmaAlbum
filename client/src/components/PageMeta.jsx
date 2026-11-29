import { useEffect } from 'react';

const SITE = 'https://smaalbum.vercel.app';

/** Keeps title, description, canonical, robots and OG tags in sync per route. */
export function PageMeta({ title, description, path = '/', robots = 'index, follow', image = '/og-smaalbum.jpg' }) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [, key, val] = selector.match(/\[(\w+)="([^"]+)"\]/) || [];
        if (key === 'name') el.setAttribute('name', val);
        if (key === 'property') el.setAttribute('property', val);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', robots);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `${SITE}${path}`);
    setMeta('meta[property="og:image"]', 'content', image.startsWith('http') ? image : `${SITE}${image}`);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', image.startsWith('http') ? image : `${SITE}${image}`);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE}${path}`);
  }, [title, description, path, robots, image]);

  return null;
}
