import type { Child } from 'hono/jsx';
import { appEnv, isDev } from '../../appEnv.ts';

// trail: 2026-12-12 - Portfolio link removed with the page
const nav = [{ href: '/', label: 'Home' }];

export function Layout({ title, path, children }: { title: string; path: string; children: Child }) {
  return (
    // trail: 2026-12-12 - front end reads the mode from data-app-env (parseAppEnv in src-shared/env)
    <html lang="en" data-app-env={appEnv}>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} · Investor</title>
        <link rel="stylesheet" href="/built/app.css" />
      </head>
      <body class="bg-gray-50 text-gray-900 antialiased">
        <header class="border-b border-gray-200 bg-white">
          <nav class="mx-auto flex max-w-3xl gap-6 px-6 py-4">
            <span class="font-semibold">Investor</span>
            {nav.map((n) => (
              <a href={n.href} class={n.href === path ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}>
                {n.label}
              </a>
            ))}
            {/* trail: 2026-12-12 - dev only: quick way to the playground, doubles as a "you're in dev" marker */}
            {isDev && (
              <a href="/playground" class="ml-auto text-violet-600 hover:text-violet-800">
                Playground
              </a>
            )}
          </nav>
        </header>
        <main class="mx-auto max-w-3xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
