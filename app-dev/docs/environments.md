# Environments

One setting, `APP_ENV`, is `development` or `production`. Unset means production, so anything dev-only stays off unless you ask for it. Any other value stops the server with an error.

| | `pnpm dev` | `pnpm build` then `pnpm start` |
| --- | --- | --- |
| `APP_ENV` | `development` | `production` |
| Server | `tsx watch`, restarts on edits | `tsx`, no watch |
| CSS | Tailwind watch, unminified, `built-dev/` | minified once, `built/` |
| Playground | at `/playground`, linked in the nav | not loaded at all |

`pnpm start` refuses to run if `built/app.css` is missing. Dev and production CSS sit in separate folders, so production never serves a stale or unminified dev build.

## Reading the mode

- Back end: `isDev` / `appEnv` from [`appEnv`](../../src-app/appEnv.ts).
- Front end: `document.documentElement.dataset.appEnv`, set by [`Layout`](../../src-app/go/view/Layout.tsx). Pass it through `parseAppEnv` from [`shared appEnv`](../../src-shared/env/src/appEnv.ts) to get the same type and default.

## Dev-only things

Gate them on `isDev` and load them with a dynamic `import()` inside the check, like the playground in [`start.ts`](../../src-app/start.ts), so their code never loads in production. Example reports will go here too when they exist.
