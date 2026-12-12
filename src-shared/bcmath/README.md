# bcmath

TypeScript library that mirrors **PHP bcmath** for arbitrary-precision decimal math. All operands and results are **strings** (no floats). Behaviour is aligned with PHP: truncation by scale, negative zero normalized to zero.

Used by both back end and front end. Use it for all money and quantity maths, never JS numbers.

## What’s included

- **bcadd**, **bcsub**, **bcmul**, **bcdiv** — same names and semantics as PHP bcmath. `bcdiv` throws on division by zero.
- **bccomp** — returns `-1`, `0` or `1` after truncating both operands to scale.
- **bcround** — PHP 8.4 `bcround`, with all 8 `RoundingMode`s (default `HalfAwayFromZero`).
- **bcparse** / **bcformat** / `IntegerParts` — parse a decimal string into `{ sign, digits, decimalPlaces }` and format it back at a scale.
- **Scale** = number of decimal places in the result (truncation, not rounding). Optional; default is `0`. A negative scale throws.
- **String in, string out** for every argument and return value.

Inputs must match `-?\d+(\.\d+)?` (surrounding whitespace is trimmed, empty string is `0`). Unlike PHP, `+1`, `.5` and `5.` are rejected.

## Layout

```
src-shared/bcmath/
├── src/
│   └── bcmath.ts           # implementation
├── test/
│   ├── bcmath.test.json    # hand-picked cases with expected results (checked against PHP)
│   └── bcmath.test.ts      # Jest-style tests over the JSON cases
└── README.md
```

## Tests

`bcmath.test.ts` was ported from the app and still uses `@jest/globals`. There is no test runner in this repo yet (see the todo in [`master memory`](../../app-dev/docs/memory/master.md)).

The PHP parity tooling from the app (TS vs PHP compare, 1M random-case runs and their reference results) was not ported. All JSON cases were produced by PHP, so they remain the reference.

## Usage example

```ts
import { bcadd, bcsub, bcmul, bcdiv, bcround, bccomp } from "./src/bcmath.ts";

bcadd("1.5", "2.25", 2);   // "3.75"
bcsub("10", "3");          // "7"
bcmul("0.1", "0.2", 2);    // "0.02"
bcdiv("22", "7", 3);       // "3.142"
bccomp("1.001", "1", 2);   // 0
bcround("2.5", 0);         // "3"
bcround("3.456", 2);       // "3.46"
```

## Design note: no parts-in API

The arithmetic functions take strings only, not pre-parsed `IntegerParts`. PHP bcmath truncates to scale on every call, so keeping extra precision between operations in parts space would drift from PHP results. Truncating between operations to stay in sync would remove the benefit, leaving only the saved string parse, which is not worth the extra API.
