import { bcadd, bccomp, bcdiv, bcmul, bcround, bcsub } from '../../src-shared/bcmath/src/bcmath.ts';
import { definePlayground } from '../definePlayground.ts';

// Inspired by app's story-number-short: type numbers, see what comes out.
// Shows bcmath next to plain JS numbers, so float drift is easy to spot.

const ops = {
  add: { label: 'a + b', bc: (a: string, b: string, s: number) => bcadd(a, b, s), js: (a: number, b: number) => a + b },
  sub: { label: 'a − b', bc: (a: string, b: string, s: number) => bcsub(a, b, s), js: (a: number, b: number) => a - b },
  mul: { label: 'a × b', bc: (a: string, b: string, s: number) => bcmul(a, b, s), js: (a: number, b: number) => a * b },
  div: { label: 'a ÷ b', bc: (a: string, b: string, s: number) => bcdiv(a, b, s), js: (a: number, b: number) => a / b },
  comp: { label: 'compare a, b', bc: (a: string, b: string, s: number) => String(bccomp(a, b, s)), js: (a: number, b: number) => Math.sign(a - b) },
  round: { label: 'round a to scale', bc: (a: string, _b: string, s: number) => bcround(a, s), js: (a: number, _b: number, s: number) => Math.round(a * 10 ** s) / 10 ** s },
} as const;
type Op = keyof typeof ops;

export default definePlayground({
  title: 'bcmath calculator',
  description: 'Try bcmath on any two numbers and compare with plain JS maths.',
  render: (c) => {
    const a = c.req.query('a') ?? '0.1';
    const b = c.req.query('b') ?? '0.2';
    const op = (c.req.query('op') ?? 'add') as Op;
    // trail: 2026-12-12 - own-key lookup (?op=constructor gave 500) and a valid scale (scale=abc gave a BigInt error)
    const chosen = Object.hasOwn(ops, op) ? ops[op] : ops.add;
    const rawScale = Number(c.req.query('scale') ?? '2');
    const scale = Number.isInteger(rawScale) && rawScale >= 0 ? rawScale : 2;

    let bcResult: string;
    let error = '';
    try {
      bcResult = chosen.bc(a, b, scale);
    } catch (e) {
      bcResult = '';
      error = (e as Error).message;
    }
    const jsResult = String(chosen.js(Number(a), Number(b), scale));
    // trail: 2026-12-12 - JS can give 1e-7, Infinity or NaN, which bccomp rejects; count those as different
    const differs = !error && bcResult !== '' && (!/^-?\d+(\.\d+)?$/.test(jsResult) || bccomp(bcResult, jsResult, 20) !== 0);

    const field = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 tabular-nums';
    return (
      <div class="space-y-6">
        <form method="get" class="grid grid-cols-2 gap-4 rounded-lg bg-white p-5 shadow-sm md:grid-cols-4">
          <label class="text-sm text-slate-500">
            a
            <input name="a" value={a} class={field} />
          </label>
          <label class="text-sm text-slate-500">
            b
            <input name="b" value={b} class={field} />
          </label>
          <label class="text-sm text-slate-500">
            op
            <select name="op" class={field}>
              {(Object.keys(ops) as Op[]).map((k) => (
                <option value={k} selected={k === op}>{ops[k].label}</option>
              ))}
            </select>
          </label>
          <label class="text-sm text-slate-500">
            scale
            <input name="scale" type="number" value={String(scale)} class={field} />
          </label>
          <button class="col-span-2 rounded-md bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-700 md:col-span-4">
            Calculate
          </button>
        </form>

        <div class="grid gap-4 md:grid-cols-2">
          <div class="rounded-lg bg-white p-5 shadow-sm">
            <div class="text-sm text-slate-500">bcmath</div>
            {error ? (
              <div class="mt-1 text-red-600">{error}</div>
            ) : (
              <div class="mt-1 text-2xl font-semibold tabular-nums">{bcResult}</div>
            )}
          </div>
          <div class={'rounded-lg p-5 shadow-sm ' + (differs ? 'bg-amber-50' : 'bg-white')}>
            <div class="text-sm text-slate-500">JS number</div>
            <div class="mt-1 text-2xl font-semibold tabular-nums">{jsResult}</div>
            {differs && <div class="mt-1 text-sm text-amber-700">Not the same as bcmath</div>}
          </div>
        </div>

        <p class="text-sm text-slate-500">
          bcmath truncates to the scale (like PHP), except round. Try a = 0.1, b = 0.2, scale 20.
        </p>
      </div>
    );
  },
});
