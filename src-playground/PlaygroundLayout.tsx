import type { Child } from 'hono/jsx';

// Own layout and stylesheet, so nothing here leaks into the main app's Layout or app.css.
export function PlaygroundLayout({ title, children }: { title: string; children: Child }) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} · Playground</title>
        <link rel="stylesheet" href="/built/playground.css" />
      </head>
      <body class="bg-slate-50 text-slate-900 antialiased">
        <header class="border-b border-slate-200 bg-white">
          <nav class="mx-auto flex max-w-4xl items-center gap-6 px-6 py-3 text-sm">
            <a href="/playground" class="font-semibold text-violet-700">Playground</a>
            <span class="text-slate-400">{title}</span>
            <a href="/" class="ml-auto text-slate-500 hover:text-slate-900">App</a>
          </nav>
        </header>
        <main class="mx-auto max-w-4xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
