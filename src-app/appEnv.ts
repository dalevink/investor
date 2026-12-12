import { type AppEnv, parseAppEnv } from '../src-shared/env/src/appEnv.ts';

// trail: 2026-12-12 - server side of the mode; set by pnpm dev / pnpm start, defaults to production. A bad value exits with one line, not a stack trace
export const appEnv: AppEnv = (() => {
  try {
    return parseAppEnv(process.env.APP_ENV);
  } catch (e) {
    console.error((e as Error).message);
    process.exit(1);
  }
})();
export const isDev = appEnv === 'development';

// Dev and production CSS go to separate folders, so production never serves an unminified or stale dev build.
export const builtDir = isDev ? './built-dev' : './built';
