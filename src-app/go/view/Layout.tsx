import type { Child } from 'hono/jsx';

// trail: 2026-12-12 - Portfolio link removed with the page
const nav = [{ href: '/', label: 'Home' }];

export function Layout({ title, path, children }: { title: string; path: string; children: Child }) {
  return (
    <html lang="en">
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
          </nav>
        </header>
        <main class="mx-auto max-w-3xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
