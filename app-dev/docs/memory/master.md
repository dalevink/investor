# Master

- 2026-12-12 13:43 - Project started over (first scaffold dropped). Copied bcmath from the app into [`bcmath`](../../../src-shared/bcmath/src/bcmath.ts), unchanged; its tests are still Jest, no runner here yet
- 2026-12-12 13:45 - Memory concept brought over from the app: [`AGENTS.md`](../../../AGENTS.md), this file, [`ride-along`](./ride-along.md), [`docs index`](../_docs.md)
- 2026-12-12 16:27 - Server-side pages: Hono JSX + Tailwind v4 CLI, [`pages`](../../../src-app/go/controller/pages.tsx) with Home and Portfolio (sample holdings, values via bcmath, truncated to 2 places). Tailwind watch needs `--watch=always` (plain `--watch` quits when stdin closes, e.g. run in background)
- 2026-12-12 16:50 - Review of first two commits: bcmath README rewritten for this repo, bcdiv/bccomp now reject negative scale like the rest
- 2026-12-12 17:00 - Playground: src-playground/ pages at /playground (dev only, own CSS), quick open list like app's
- 2026-12-12 17:30 - Review of [`playground`](../playground.md): gate is now `PLAYGROUND=1` (pnpm start served it), pages no longer 500 on odd query values
- 2026-12-12 17:45 - Dev and prod: [`environments`](../environments.md), one `APP_ENV` (unset = production), `pnpm build` minifies to `built/`, playground gate is now dev mode
- 2026-12-12 17:55 - Portfolio page (and its playground) removed, not needed; home now says "Financial reporting, created by Vink Investments Ltd"
- 2026-12-13 10:58 - Logo options playground ([`logo-options`](../../../src-playground/pages/logo-options.tsx)), 8 SVGs in `src-playground/logos/`; Burst (7) chosen for now
- 2026-12-13 11:19 - Home is a full-width demo-scene hero ([`HeroBanner`](../../../src-app/go/view/HeroBanner.tsx), canvas particle wave) with Burst logo + nav; night logo (`mode="night"`), favicon follows dark mode; playground link removed
- 2026-12-13 11:25 - Tests: Vitest, `pnpm test`; bcmath suite runs (1413 cases pass)
- 2026-12-13 21:25 - FIF methods doc: [`fif-methods`](../fif-methods.md), FDR and CV formulas, quick sale, examples, open questions

## Files

- [`AGENTS.md`](../../../AGENTS.md)
- [`bcmath`](../../../src-shared/bcmath/src/bcmath.ts)
- [`pages`](../../../src-app/go/controller/pages.tsx)
- [`Layout`](../../../src-app/go/view/Layout.tsx)
- [`start`](../../../src-app/start.ts)
- [`bcmath README`](../../../src-shared/bcmath/README.md)
- [`playground routes`](../../../src-playground/routes.tsx)
- [`playground doc`](../playground.md)
- [`appEnv`](../../../src-app/appEnv.ts)
- [`environments doc`](../environments.md)
- [`fif-methods doc`](../fif-methods.md)

## Todos

- [x] Choose a way to make pages: server-side Hono JSX + Tailwind
- [x] Pick a test runner and get the bcmath tests running
