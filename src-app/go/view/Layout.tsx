import type { Child } from 'hono/jsx';
import { appEnv } from '../../appEnv.ts';
import { Logo } from './Logo.tsx';

// trail: 2026-12-12 - Portfolio link removed with the page
const nav = [{ href: '/', label: 'Home' }];

// trail: 2026-12-13 - nav sits right of the logo; night tone for use inside the dark hero
function Nav({ path, mode }: { path: string; mode: 'day' | 'night' }) {
  const on = mode === 'night' ? 'text-white' : 'text-blue-600';
  const off = mode === 'night' ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-900';
  return (
    <nav class="flex gap-6">
      {nav.map((n) => (
        <a href={n.href} class={n.href === path ? on : off}>
          {n.label}
        </a>
      ))}
    </nav>
  );
}

// trail: 2026-12-13 - optional full-width hero replaces the header; it gets the logo + nav row to place
type Hero = (top: Child) => Child;

export function Layout({ title, path, hero, children }: { title: string; path: string; hero?: Hero; children?: Child }) {
  return (
    // trail: 2026-12-12 - front end reads the mode from data-app-env (parseAppEnv in src-shared/env)
    <html lang="en" data-app-env={appEnv}>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} · Investor</title>
        <link rel="stylesheet" href="/built/app.css" />
        {/* trail: 2026-12-13 - Burst icon as favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body class="bg-gray-50 text-gray-900 antialiased">
        {/* trail: 2026-12-13 - Playground link removed: open /playground directly in dev */}
        {/* trail: 2026-12-13 - header is the Burst logo with the nav to its right (no "Investor" text) */}
        {hero ? (
          hero(
            <div class="flex items-center gap-10">
              <a href="/">
                <Logo mode="night" class="h-11 w-auto" />
              </a>
              <Nav path={path} mode="night" />
            </div>,
          )
        ) : (
          <header class="border-b border-gray-200 bg-white">
            <div class="mx-auto flex max-w-5xl items-center gap-10 px-6 py-3">
              <a href="/">
                <Logo class="h-9 w-auto" />
              </a>
              <Nav path={path} mode="day" />
            </div>
          </header>
        )}
        {children && <main class="mx-auto max-w-5xl px-6 py-10">{children}</main>}
      </body>
    </html>
  );
}
