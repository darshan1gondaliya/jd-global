import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { canonicalUrl, PAGE_META, pageFromPath } from './routes.ts';

export function render(url: string) {
  const pathname = url.split('?')[0] || '/';
  const page = pageFromPath(pathname);
  const html = renderToString(<App url={pathname} />);
  const meta = PAGE_META[page];
  const canonical = canonicalUrl(page);
  const webpageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: canonical,
    inLanguage: 'en-IN',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: meta.image,
      caption: meta.imageAlt,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'JD Global Green Energy',
      url: 'https://www.jdglobalgreen.com',
    },
  };
  return { html, ...meta, canonical, webpageLd: JSON.stringify(webpageLd) };
}
