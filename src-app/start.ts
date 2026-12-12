import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { mkdirSync } from 'node:fs';
import { Hono } from 'hono';
import { pages } from './go/controller/pages.tsx';

// Tailwind writes app.css here; make sure it exists before serveStatic checks it.
mkdirSync('./built-dev', { recursive: true });

const app = new Hono();
app.use('/built/*', serveStatic({ root: './built-dev', rewriteRequestPath: (p) => p.replace(/^\/built/, '') }));
app.route('/', pages);

// trail: 2026-12-12 - playgrounds live in src-playground/; loaded only with PLAYGROUND=1 (set by pnpm dev) so they add nothing to the app
if (process.env.PLAYGROUND === '1') {
  const { playground } = await import('../src-playground/routes.tsx');
  app.route('/playground', playground);
}

const port = Number(process.env.PORT ?? 3000);
serve({ fetch: app.fetch, port }, () => console.log(`investor on http://localhost:${port}`));
