# Playground

Scratch pages to try things with real code: [`/playground`](http://localhost:3000/playground) in dev. The app has no link to it: open the URL directly.

Everything lives in [`src-playground/`](../../src-playground/). [`start.ts`](../../src-app/start.ts) imports it only in development (`APP_ENV=development`, set by `pnpm dev`, see [`environments`](./environments.md)), so its routes and code never load in the real app. It has its own stylesheet, [`playground.css`](../../src-playground/playground.css) → `built-dev/playground.css`, and `app.css` no longer scans it, so playground classes don't grow `app.css`.

## Add a playground

Add a `.tsx` file to [`src-playground/pages/`](../../src-playground/pages/). The file name is the URL: `pages/my-thing.tsx` → `/playground/my-thing`.

```tsx
import { definePlayground } from '../definePlayground.ts';

export default definePlayground({
  title: 'My thing',
  description: 'One line for the quick open list.',
  render: (c) => <div>{c.req.query('x')}</div>,
});
```

Pages are server-rendered like the app. For inputs use a `method="get"` form and read `c.req.query(...)`, see [`rebalance`](../../src-playground/pages/rebalance.tsx). To check an app view with odd data, import the view and render it directly with test data.

`tsx watch` restarts on edits to files it has loaded; restart `pnpm dev` after adding a new file.

## Quick open

`/playground` lists every page. Start typing anywhere to filter (starts-with first), arrows to move, Enter or Space opens in a new tab, Esc clears. [`QuickOpen.tsx`](../../src-playground/QuickOpen.tsx), a small inline script, no client framework.
