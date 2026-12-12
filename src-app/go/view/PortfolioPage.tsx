export type HoldingRow = { symbol: string; units: string; price: string; value: string };

export function PortfolioPage({ rows, total }: { rows: HoldingRow[]; total: string }) {
  return (
    <section>
      <h1 class="mb-6 text-3xl font-semibold">Portfolio</h1>
      <table class="w-full rounded-lg bg-white text-left shadow-sm">
        <thead class="border-b border-gray-200 text-sm text-gray-500">
          <tr>
            <th class="px-4 py-3">Symbol</th>
            <th class="px-4 py-3 text-right">Units</th>
            <th class="px-4 py-3 text-right">Price</th>
            <th class="px-4 py-3 text-right">Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr class="border-b border-gray-100">
              <td class="px-4 py-3 font-medium">{r.symbol}</td>
              <td class="px-4 py-3 text-right tabular-nums">{r.units}</td>
              <td class="px-4 py-3 text-right tabular-nums">{r.price}</td>
              <td class="px-4 py-3 text-right tabular-nums">{r.value}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr class="font-semibold">
            <td class="px-4 py-3" colspan={3}>Total</td>
            <td class="px-4 py-3 text-right tabular-nums">{total}</td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
}
