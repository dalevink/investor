import { readdirSync } from 'node:fs';
import { Hono } from 'hono';
import type { Playground } from './definePlayground.ts';
import { PlaygroundLayout } from './PlaygroundLayout.tsx';
import { QuickOpen } from './QuickOpen.tsx';

// Every .tsx in pages/ is a playground at /playground/<file-name>; no list to keep up to date.
// Mounted by start.ts outside production only, so none of this loads in the real app.
const pagesDir = new URL('./pages/', import.meta.url);
const files = readdirSync(pagesDir).filter((f) => f.endsWith('.tsx')).sort();

const pages: { name: string; playground: Playground }[] = [];
for (const file of files) {
  const mod = (await import(new URL(file, pagesDir).href)) as { default?: Playground };
  if (!mod.default) throw new Error(`src-playground/pages/${file} needs: export default definePlayground({...})`);
  pages.push({ name: file.replace(/\.tsx$/, ''), playground: mod.default });
}

export const playground = new Hono();

playground.get('/', (c) =>
  c.html(
    <PlaygroundLayout title="All">
      <QuickOpen
        items={pages.map((p) => ({
          name: p.name,
          href: `/playground/${p.name}`,
          description: p.playground.description,
        }))}
      />
    </PlaygroundLayout>,
  ),
);

for (const { name, playground: p } of pages) {
  playground.get(`/${name}`, async (c) =>
    c.html(
      <PlaygroundLayout title={p.title}>
        <h1 class="mb-1 text-2xl font-semibold">{p.title}</h1>
        {p.description && <p class="mb-6 text-slate-500">{p.description}</p>}
        {await p.render(c)}
      </PlaygroundLayout>,
    ),
  );
}
