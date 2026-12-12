import { readdirSync, readFileSync } from 'node:fs';
import { raw } from 'hono/html';
import { definePlayground } from '../definePlayground.ts';

// Logo options for "Investor": each design is src-playground/logos/<n>-<slug>.svg plus a .json
// with title, concept and a 3-colour palette (Primary, Supporting, Tint). Read on each request.

type Swatch = { role: string; name: string; hex: string };
type Logo = { slug: string; svg: string; title: string; concept: string; palette: Swatch[] };

const logosDir = new URL('../logos/', import.meta.url);

function loadLogos(): Logo[] {
  return readdirSync(logosDir)
    .filter((f) => f.endsWith('.svg'))
    .sort()
    .map((file) => {
      const slug = file.replace(/\.svg$/, '');
      const svg = readFileSync(new URL(file, logosDir), 'utf8');
      let meta = { title: slug, concept: '', palette: [] as Swatch[] };
      try {
        meta = { ...meta, ...JSON.parse(readFileSync(new URL(`${slug}.json`, logosDir), 'utf8')) };
      } catch {
        // no or bad .json: show the svg anyway
      }
      return { slug, svg, ...meta };
    });
}

export default definePlayground({
  title: 'Logo options',
  description: 'Modern, clean logo directions for Investor, each with a 3-colour palette.',
  render: () => {
    const logos = loadLogos();
    const tint = (l: Logo) => l.palette.find((s) => s.role === 'Tint')?.hex ?? '#f1f5f9';
    return (
      <div class="space-y-8">
        {logos.map((l, i) => (
          <section class="overflow-hidden rounded-lg bg-white shadow-sm">
            <div class="flex items-baseline gap-3 border-b border-slate-100 px-5 py-3">
              <span class="text-sm text-slate-400">{i + 1}</span>
              <h2 class="shrink-0 text-lg font-semibold">{l.title}</h2>
              <p class="text-sm text-slate-500">{l.concept}</p>
            </div>
            <div class="grid md:grid-cols-2">
              <div class="flex items-center justify-center p-8 [&>svg]:w-full [&>svg]:max-w-md">{raw(l.svg)}</div>
              <div
                class="flex items-center justify-center p-8 [&>svg]:w-full [&>svg]:max-w-md"
                style={`background:${tint(l)}`}
              >
                {raw(l.svg)}
              </div>
            </div>
            <div class="flex flex-wrap items-end gap-6 border-t border-slate-100 px-5 py-4">
              {l.palette.map((s) => (
                <div class="flex items-center gap-3">
                  <div class="h-12 w-12 rounded-md ring-1 ring-black/10" style={`background:${s.hex}`} />
                  <div class="text-sm leading-tight">
                    <div class="font-medium">{s.role}</div>
                    <div class="text-slate-500">{s.name}</div>
                    <div class="font-mono text-xs text-slate-400">{s.hex}</div>
                  </div>
                </div>
              ))}
              <div class="ml-auto flex items-center gap-3" title="Small sizes">
                <div class="w-28 [&>svg]:w-full">{raw(l.svg)}</div>
                <div class="w-16 [&>svg]:w-full">{raw(l.svg)}</div>
              </div>
            </div>
          </section>
        ))}
      </div>
    );
  },
});
