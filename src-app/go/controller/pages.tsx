import { Hono } from 'hono';
import { bcadd, bcmul } from '../../../src-shared/bcmath/src/bcmath.ts';
import { HomePage } from '../view/HomePage.tsx';
import { Layout } from '../view/Layout.tsx';
import { PortfolioPage } from '../view/PortfolioPage.tsx';

// Placeholder until holdings come from a database. Strings, so bcmath does the maths.
const holdings = [
  { symbol: 'VTI', units: '10.5', price: '301.27' },
  { symbol: 'VXUS', units: '20', price: '64.815' },
  { symbol: 'BND', units: '15.125', price: '72.10' },
];

export const pages = new Hono();

pages.get('/', (c) =>
  c.html(
    <Layout title="Home" path="/">
      <HomePage />
    </Layout>,
  ),
);

pages.get('/portfolio', (c) => {
  // Values truncate to 2 places (bcmath scale), not round. Fine for placeholder data.
  const rows = holdings.map((h) => ({ ...h, value: bcmul(h.units, h.price, 2) }));
  const total = rows.reduce((sum, r) => bcadd(sum, r.value, 2), '0');
  return c.html(
    <Layout title="Portfolio" path="/portfolio">
      <PortfolioPage rows={rows} total={total} />
    </Layout>,
  );
});
