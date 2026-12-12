import { bcadd, bccomp, bcdiv, bcmul, bcsub } from '../../src-shared/bcmath/src/bcmath.ts';
import { definePlayground } from '../definePlayground.ts';

// Inspired by app's _rebalance story: holdings + target weights + cash to deposit,
// how many units to buy or sell to land on target. Throwaway maths, not advice.

const sample = `VTI 10.5 301.27 60
VXUS 20 64.815 30
BND 15.125 72.10 10`;

type Row = { symbol: string; units: string; price: string; target: string };

function parse(text: string): { rows: Row[]; bad: string[] } {
  const rows: Row[] = [];
  const bad: string[] = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const [symbol, units, price, target] = line.split(/\s+/);
    if (!symbol || !units || !price || !target || ![units, price, target].every((n) => /^-?\d+(\.\d+)?$/.test(n))) {
      bad.push(line);
      continue;
    }
    rows.push({ symbol, units, price, target });
  }
  return { rows, bad };
}

export default definePlayground({
  title: 'Rebalance',
  description: 'Holdings, target % and a cash deposit in; units to buy or sell out.',
  render: (c) => {
    const text = c.req.query('holdings') ?? sample;
    const cash = c.req.query('cash') || '1000';
    const { rows, bad } = parse(text);

    const values = rows.map((r) => bcmul(r.units, r.price, 2));
    const invested = values.reduce((sum, v) => bcadd(sum, v, 2), '0');
    // trail: 2026-12-12 - keep the cash actually used, so the footer and warning match the total
    const cashOk = /^\d+(\.\d+)?$/.test(cash);
    const cashUsed = cashOk ? cash : '0';
    const total = bcadd(invested, cashUsed, 2);
    const targetSum = rows.reduce((sum, r) => bcadd(sum, r.target, 4), '0');

    const plan = rows.map((r, i) => {
      const value = values[i] ?? '0';
      const targetValue = bcdiv(bcmul(total, r.target, 6), '100', 2);
      const diff = bcsub(targetValue, value, 2);
      const trade = bccomp(r.price, '0', 6) === 0 ? '0' : bcdiv(diff, r.price, 4);
      const nowPct = bccomp(total, '0', 2) === 0 ? '0' : bcdiv(bcmul(value, '100', 4), total, 2);
      return { ...r, value, nowPct, targetValue, diff, trade };
    });

    const field = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm';
    const th = 'px-3 py-2 text-right';
    const td = 'px-3 py-2 text-right tabular-nums';
    return (
      <div class="space-y-6">
        <form method="get" class="space-y-4 rounded-lg bg-white p-5 shadow-sm">
          <label class="block text-sm text-slate-500">
            One per line: symbol units price target%
            <textarea name="holdings" rows={5} class={field}>{text}</textarea>
          </label>
          <div class="flex items-end gap-4">
            <label class="text-sm text-slate-500">
              Cash to deposit
              <input name="cash" value={cash} class={field} />
            </label>
            <button class="rounded-md bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-700">Rebalance</button>
          </div>
          {!cashOk && <p class="text-sm text-red-600">Cash ignored: {cash} (use a positive number)</p>}
          {bad.length > 0 && <p class="text-sm text-red-600">Skipped: {bad.join(' · ')}</p>}
          {bccomp(targetSum, '100', 4) !== 0 && (
            <p class="text-sm text-amber-700">Targets add up to {targetSum}%, not 100%.</p>
          )}
        </form>

        <table class="w-full rounded-lg bg-white text-left shadow-sm">
          <thead class="border-b border-slate-200 text-sm text-slate-500">
            <tr>
              <th class="px-3 py-2">Symbol</th>
              <th class={th}>Value</th>
              <th class={th}>Now %</th>
              <th class={th}>Target %</th>
              <th class={th}>Target value</th>
              <th class={th}>Buy / sell $</th>
              <th class={th}>Units</th>
            </tr>
          </thead>
          <tbody>
            {plan.map((p) => {
              const sign = bccomp(p.trade, '0', 4);
              return (
                <tr class="border-b border-slate-100">
                  <td class="px-3 py-2 font-medium">{p.symbol}</td>
                  <td class={td}>{p.value}</td>
                  <td class={td}>{p.nowPct}</td>
                  <td class={td}>{p.target}</td>
                  <td class={td}>{p.targetValue}</td>
                  <td class={td}>{p.diff}</td>
                  <td class={td + (sign > 0 ? ' text-green-700' : sign < 0 ? ' text-red-700' : '')}>
                    {sign > 0 ? 'buy ' : sign < 0 ? 'sell ' : ''}
                    {p.trade.replace(/^-/, '')}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot class="text-sm text-slate-500">
            <tr>
              <td class="px-3 py-2">Invested</td>
              <td class={td}>{invested}</td>
              <td class="px-3 py-2" colspan={3}>+ cash {cashUsed} = {total}</td>
              <td colspan={2}></td>
            </tr>
          </tfoot>
        </table>
        <p class="text-sm text-slate-500">Units truncate to 4 places, money to 2 (bcmath scale).</p>
      </div>
    );
  },
});
