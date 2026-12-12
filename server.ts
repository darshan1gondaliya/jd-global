import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function start() {
  const app = express();
  const vite = await createViteServer({
    root: __dirname,
    server: { middlewareMode: true },
    appType: 'custom',
  });

  app.use(vite.middlewares);

  app.use(async (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const url = req.originalUrl;
    const pathname = url.split('?')[0] ?? '/';
    if (pathname.includes('.') || pathname.startsWith('/@') || pathname.startsWith('/src/')) {
      next();
      return;
    }

    try {
      const templatePath = path.resolve(__dirname, 'index.html');
      let template = fs.readFileSync(templatePath, 'utf-8');
      template = await vite.transformIndexHtml(url, template);

      const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
      const rendered = await render(pathname);

      const html = template
        .replace('<!--ssr-outlet-->', rendered.html)
        .replaceAll('__TITLE__', escapeHtml(rendered.title))
        .replaceAll('__DESCRIPTION__', escapeHtml(rendered.description))
        .replaceAll('__KEYWORDS__', escapeHtml(rendered.keywords))
        .replaceAll('__CANONICAL__', escapeHtml(rendered.canonical))
        .replaceAll('__IMAGE__', escapeHtml(rendered.image))
        .replaceAll('__IMAGE_ALT__', escapeHtml(rendered.imageAlt))
        .replace('__WEBPAGE_LD__', rendered.webpageLd);

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    } catch (error) {
      vite.ssrFixStacktrace(error as Error);
      next(error);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SSR server running at http://localhost:${PORT}`);
  });
}

start();
