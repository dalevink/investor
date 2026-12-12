import { bcadd, bcmul } from '../../src-shared/bcmath/src/bcmath.ts';
import { PortfolioPage } from '../../src-app/go/view/PortfolioPage.tsx';
import { definePlayground } from '../definePlayground.ts';

// Like app's playground pages that render a real view with test data:
// the real PortfolioPage fed awkward rows, to check layout without touching app data.

const cases = {
  normal: [
    { symbol: 'VTI', units: '10.5', price: '301.27' },
    { symbol: 'BND', units: '15.125', price: '72.10' },
  ],
  long: [
    { symbol: 'VERYLONGSYMBOLNAME.AX', units: '123456789.123456', price: '98765.4321' },
    { symbol: 'X', units: '0.000001', price: '0.01' },
  ],
  empty: [],
} satisfies Record<string, { symbol: string; units: string; price: string }[]>;
type Case = keyof typeof cases;

export default definePlayground({
  title: 'Portfolio table',
  description: 'The real PortfolioPage view with normal, long and empty data.',
  render: (c) => {
    const pick = (c.req.query('case') ?? 'normal') as Case;
    // trail: 2026-12-12 - own-key lookup; ?case=toString gave 500
    const holdings = Object.hasOwn(cases, pick) ? cases[pick] : cases.normal;
    const rows = holdings.map((h) => ({ ...h, value: bcmul(h.units, h.price, 2) }));
    const total = rows.reduce((sum, r) => bcadd(sum, r.value, 2), '0');
    return (
      <div class="space-y-6">
        <div class="flex gap-2">
          {(Object.keys(cases) as Case[]).map((k) => (
            <a
              href={`?case=${k}`}
              class={'rounded-md px-3 py-1 text-sm ' + (k === pick ? 'bg-violet-600 text-white' : 'bg-white text-slate-600 shadow-sm hover:bg-slate-100')}
            >
              {k}
            </a>
          ))}
        </div>
        <PortfolioPage rows={rows} total={total} />
      </div>
    );
  },
});
