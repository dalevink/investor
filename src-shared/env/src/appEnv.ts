// trail: 2026-12-12 - one mode for the whole app; back end reads APP_ENV, front end reads <html data-app-env>
// Shared by back end and front end, so no process or document here: each side passes in its raw value.

export const appEnvs = ['development', 'production'] as const;
export type AppEnv = (typeof appEnvs)[number];

// Unset means production, so dev-only things (playground, example reports) never leak by accident.
// Anything else unknown is a typo; fail loudly rather than guess.
export function parseAppEnv(value: string | undefined): AppEnv {
  if (value === undefined || value === '') return 'production';
  if ((appEnvs as readonly string[]).includes(value)) return value as AppEnv;
  throw new Error(`APP_ENV must be one of ${appEnvs.join(', ')} (got "${value}")`);
}
