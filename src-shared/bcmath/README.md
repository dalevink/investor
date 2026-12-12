# round-fix

TypeScript library that mirrors **PHP bcmath** for arbitrary-precision decimal math. All operands and results are **strings** (no floats). Behaviour is aligned with PHP: truncation by scale, negative zero normalized to zero.

## What’s included

- **bcadd**, **bcsub**, **bcmul**, **bcdiv** — same names and semantics as PHP bcmath.
- **bcround** — round half away from zero (PHP `RoundingMode::HalfAwayFromZero`, the only supported mode).
- **Scale** = number of decimal places in the result (truncation, not rounding). Optional; default is `0`.
- **String in, string out** for every argument and return value.

## Requirements

- **Node.js** and **tsx** (for running TypeScript scripts).
- **Jest** (for unit tests — configured at the frontend repo root inside `app/frontend`).
- **PHP** with bcmath (for parity tests and random reference runs).

## Project layout

```
source/bcmath/
├── src/
│   └── bcmath.ts       # TS implementation (bcadd, bcsub, bcmul, bcdiv, bcround)
├── test/
│   ├── bcmath.test.json    # Hand-picked test cases (expected results)
│   ├── bcmath.test.ts      # Jest unit tests against JSON
│   ├── run-ts.ts           # Run JSON cases through TS → JSON output
│   ├── run-php.php         # Run JSON cases through PHP → JSON output
│   ├── compare.ts          # Compare TS vs PHP on JSON cases
│   ├── random-run.ts       # 1M random cases: PHP vs TS parity test
│   └── run-random-php.php  # PHP stdin JSONL → one result per line
├── docs/
│   └── random-reference-runs.md   # 5 reference runs with samples
└── README.md
```

## Scripts

Run from the **frontend repo root** (`app/frontend`):

| Command | Description |
|---------|-------------|
| `npx jest --testPathPatterns bcmath` | Run unit tests (JSON cases + division-by-zero). |

Run from `source/bcmath/`:

| Command | Description |
|---------|-------------|
| `npx tsx test/run-ts.ts` | Run JSON cases through TS, print results as JSON. |
| `php test/run-php.php` | Run JSON cases through PHP, print results as JSON. |
| `npx tsx test/compare.ts` | Run same JSON cases in TS and PHP; exit 0 only if identical. |
| `npx tsx test/random-run.ts` | Random parity test: 1M cases (PHP vs TS), report pass/fail + samples. |

## Random test options

- **RANDOM_N** — number of random cases (default: `1000000`).  
  Example: `RANDOM_N=50000 npx tsx test/random-run.ts`
- **RANDOM_SEED** — seed for reproducible runs (default: `42`).  
  Example: `RANDOM_SEED=7 npx tsx test/random-run.ts`

## Usage example

```ts
import { bcadd, bcsub, bcmul, bcdiv, bcround } from "./src/bcmath";

bcadd("1.5", "2.25", 2);   // "3.75"
bcsub("10", "3", null);     // "7"
bcmul("0.1", "0.2", 2);    // "0.02"
bcdiv("22", "7", 3);       // "3.142"
bcround("2.5", 0);         // "3"
bcround("3.456", 2);       // "3.46"
```

## Testing strategy

1. **JSON test suite** — Fixed cases in `test/bcmath.test.json`; run with `npx jest --testPathPatterns bcmath` and cross-check with `npx tsx test/compare.ts` (TS vs PHP).
2. **Random parity test** — Large number of random cases; PHP is source of truth, TS must match. See **Reference runs** in `docs/random-reference-runs.md` for 5 documented runs with sampled output.

## Reference runs

Five 1M-run reference executions (with sampled results) are recorded in:

- **docs/random-reference-runs.md**

Use them to verify behaviour after changes or to compare runs on another machine.

## Shelved ideas

### Pre-parsed `IntegerParts` API

Internally each function parses its string operands into `{ sign, digits, decimalPlaces }` via `toIntegerParts`. A "parts API" would export that type and let callers pass pre-parsed values, skipping the string→parts conversion on every call. The real saving is avoiding redundant parsing when the same operand is used in multiple operations.

**Why it was shelved:** PHP bcmath has no equivalent concept — every PHP call takes strings and truncates to scale. If the TS side kept extra precision between operations (by staying in parts space), intermediate results could diverge from what PHP produces, breaking the parity guarantee that the whole test suite depends on. Truncating to scale between operations to stay in sync would negate the benefit, since you'd be formatting back to a fixed-decimal representation anyway. The only gain left would be skipping `string → BigInt` parsing, which is not worth the added API surface.
