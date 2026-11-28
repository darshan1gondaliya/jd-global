import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { canonicalUrl, PAGE_META, pageFromPath } from './routes.ts';

export function render(url: string) {
  const pathname = url.split('?')[0] || '/';
  const page = pageFromPath(pathname);
  const html = renderToString(<App url={pathname} />);
  const meta = PAGE_META[page];
  return { html, ...meta, canonical: canonicalUrl(page) };
}
