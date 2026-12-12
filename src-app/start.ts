import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { existsSync, mkdirSync } from 'node:fs';
import { Hono } from 'hono';
import { appEnv, builtDir, isDev } from './appEnv.ts';
import { pages } from './go/controller/pages.tsx';

// trail: 2026-12-12 - dev: Tailwind watch writes built-dev/, make sure it exists before serveStatic checks it. Production: pnpm build must have run
if (isDev) {
  mkdirSync(builtDir, { recursive: true });
} else if (!existsSync(`${builtDir}/app.css`)) {
  console.error(`${builtDir}/app.css is missing: run pnpm build first`);
  process.exit(1);
}

const app = new Hono();
app.use('/built/*', serveStatic({ root: builtDir, rewriteRequestPath: (p) => p.replace(/^\/built/, '') }));
app.route('/', pages);

// trail: 2026-12-12 - playgrounds live in src-playground/; loaded only in dev (APP_ENV=development) so they add nothing to the app
if (isDev) {
  const { playground } = await import('../src-playground/routes.tsx');
  app.route('/playground', playground);
}

const port = Number(process.env.PORT ?? 3000);
serve({ fetch: app.fetch, port }, () => console.log(`investor (${appEnv}) on http://localhost:${port}`));
