/**
 * BCMath-style arbitrary precision math. String in, string out. No floats.
 * Scale = number of decimal places in result (truncation, not rounding).
 * Default scale when not provided: 0.
 */

const WELL_FORMED = /^-?\d+(\.\d+)?$/;

/** PHP normalizes negative zero to positive zero. */
function normalizeZero(s: string): string {
  if (s.startsWith("-") && /^-0(\.0*)?$/.test(s)) return "0" + s.slice(2);
  return s;
}

function wellFormed(num: string): boolean {
  return WELL_FORMED.test(num.trim());
}

function parse(num: string): { sign: -1 | 1; int: string; frac: string } {
  const s = num.trim();
  if (s === "") return { sign: 1, int: "0", frac: "" };
  if (!wellFormed(s)) throw new Error(`Invalid bcmath number: ${num}`);
  const sign = s.startsWith("-") ? -1 : 1;
  const unsigned = s.startsWith("-") ? s.slice(1) : s;
  const dot = unsigned.indexOf(".");
  const int = dot === -1 ? unsigned : unsigned.slice(0, dot);
  const frac = dot === -1 ? "" : unsigned.slice(dot + 1);
  return { sign, int: int || "0", frac };
}

export type IntegerParts = { sign: 1 | -1; digits: string; decimalPlaces: number };

/** Parse a decimal string into its integer-parts representation. */
export function bcparse(num: string): IntegerParts {
  const { sign, int, frac } = parse(num);
  const digits = int + frac;
  const decimalPlaces = frac.length;
  return {
    sign,
    digits: digits === "" ? "0" : digits.replace(/^0+/, "") || "0",
    decimalPlaces,
  };
}

/** Format integer parts back to a decimal string at the given scale. */
export function bcformat(parts: IntegerParts, scale: number = 0): string {
  return applyScale(parts.sign, parts.digits, parts.decimalPlaces, scale);
}

/** @internal alias kept so the arithmetic functions read the same */
const toIntegerParts = bcparse;

function applyScale(
  sign: 1 | -1,
  fullDigits: string,
  decimalPlaces: number,
  scale: number
): string {
  if (scale < 0) throw new Error("Scale must be >= 0");
  const totalLen = fullDigits.length;
  let intPart: string;
  let fracPart: string;
  if (decimalPlaces >= totalLen) {
    intPart = "0";
    fracPart = fullDigits.padStart(decimalPlaces, "0").slice(0, scale).padEnd(scale, "0");
  } else {
    const intLen = totalLen - decimalPlaces;
    intPart = fullDigits.slice(0, intLen) || "0";
    fracPart = (fullDigits.slice(intLen) + "0".repeat(scale)).slice(0, scale).padEnd(scale, "0");
  }
  const signStr = sign === -1 && (intPart !== "0" || fracPart !== "") ? "-" : "";
  if (scale === 0) return normalizeZero(signStr + intPart);
  return normalizeZero(signStr + intPart + "." + fracPart);
}

/** bcadd(num1, num2, scale?) */
export function bcadd(
  num1: string,
  num2: string,
  scale: number = 0
): string {
  const a = toIntegerParts(num1);
  const b = toIntegerParts(num2);
  const maxDec = Math.max(a.decimalPlaces, b.decimalPlaces);
  const padA = a.digits + "0".repeat(maxDec - a.decimalPlaces);
  const padB = b.digits + "0".repeat(maxDec - b.decimalPlaces);
  const va = BigInt(padA) * BigInt(a.sign);
  const vb = BigInt(padB) * BigInt(b.sign);
  const sum = va + vb;
  const sign = sum < 0n ? -1 : 1;
  const abs = (sum < 0n ? -sum : sum).toString();
  return applyScale(sign, abs, maxDec, scale);
}

/** bcsub(num1, num2, scale?) */
export function bcsub(
  num1: string,
  num2: string,
  scale: number = 0
): string {
  const a = toIntegerParts(num1);
  const b = toIntegerParts(num2);
  const maxDec = Math.max(a.decimalPlaces, b.decimalPlaces);
  const padA = a.digits + "0".repeat(maxDec - a.decimalPlaces);
  const padB = b.digits + "0".repeat(maxDec - b.decimalPlaces);
  const va = BigInt(padA) * BigInt(a.sign);
  const vb = BigInt(padB) * BigInt(b.sign);
  const diff = va - vb;
  const sign = diff < 0n ? -1 : 1;
  const abs = (diff < 0n ? -diff : diff).toString();
  return applyScale(sign, abs, maxDec, scale);
}

/** bcmul(num1, num2, scale?) */
export function bcmul(
  num1: string,
  num2: string,
  scale: number = 0
): string {
  const a = toIntegerParts(num1);
  const b = toIntegerParts(num2);
  const product = BigInt(a.digits) * BigInt(b.digits) * BigInt(a.sign) * BigInt(b.sign);
  const sign = product < 0n ? -1 : 1;
  const abs = (product < 0n ? -product : product).toString();
  const decimalPlaces = a.decimalPlaces + b.decimalPlaces;
  return applyScale(sign, abs, decimalPlaces, scale);
}

export const RoundingMode = {
  HalfAwayFromZero: 0,
  HalfTowardsZero: 1,
  HalfEven: 2,
  HalfOdd: 3,
  TowardsZero: 4,
  AwayFromZero: 5,
  NegativeInfinity: 6,
  PositiveInfinity: 7,
} as const;
export type RoundingMode = typeof RoundingMode[keyof typeof RoundingMode];

/** bcround(num, precision?, mode?) — matches PHP 8.4 bcround with RoundingMode */
export function bcround(
  num: string,
  precision: number = 0,
  mode: RoundingMode = RoundingMode.HalfAwayFromZero,
): string {
  const { sign, digits, decimalPlaces } = toIntegerParts(num);
  const shift = decimalPlaces - precision;

  if (shift <= 0) {
    return applyScale(sign, digits, decimalPlaces, Math.max(0, precision));
  }

  const divisor = 10n ** BigInt(shift);
  const half = divisor / 2n;
  const n = BigInt(digits);
  let quotient = n / divisor;
  const remainder = n % divisor;

  if (remainder > 0n) {
    switch (mode) {
      case RoundingMode.HalfAwayFromZero:
        if (remainder >= half) quotient += 1n;
        break;
      case RoundingMode.HalfTowardsZero:
        if (remainder > half) quotient += 1n;
        break;
      case RoundingMode.HalfEven:
        if (remainder > half || (remainder === half && quotient % 2n !== 0n)) quotient += 1n;
        break;
      case RoundingMode.HalfOdd:
        if (remainder > half || (remainder === half && quotient % 2n === 0n)) quotient += 1n;
        break;
      case RoundingMode.TowardsZero:
        break;
      case RoundingMode.AwayFromZero:
        quotient += 1n;
        break;
      case RoundingMode.NegativeInfinity:
        if (sign === -1) quotient += 1n;
        break;
      case RoundingMode.PositiveInfinity:
        if (sign === 1) quotient += 1n;
        break;
    }
  }

  if (precision >= 0) {
    return applyScale(sign, quotient.toString(), precision, precision);
  }
  const resultDigits = (quotient * 10n ** BigInt(-precision)).toString();
  return applyScale(sign, resultDigits, 0, 0);
}

/** bccomp(num1, num2, scale?) — returns -1, 0, or 1 after truncating to scale */
export function bccomp(
  num1: string,
  num2: string,
  scale: number = 0
): number {
  // trail: 2026-12-12 - reject negative scale like the other functions (and PHP)
  if (scale < 0) throw new Error("Scale must be >= 0");
  const a = toIntegerParts(num1);
  const b = toIntegerParts(num2);
  const maxDec = Math.max(a.decimalPlaces, b.decimalPlaces, scale);
  const padA = a.digits + "0".repeat(maxDec - a.decimalPlaces);
  const padB = b.digits + "0".repeat(maxDec - b.decimalPlaces);

  const endA = padA.length - maxDec + scale;
  const endB = padB.length - maxDec + scale;
  const truncA = endA > 0 ? padA.slice(0, endA) : "0";
  const truncB = endB > 0 ? padB.slice(0, endB) : "0";

  const va = BigInt(truncA) * BigInt(a.sign);
  const vb = BigInt(truncB) * BigInt(b.sign);

  if (va < vb) return -1;
  if (va > vb) return 1;
  return 0;
}

/** bcdiv(num1, num2, scale?) — throws on division by zero */
export function bcdiv(
  num1: string,
  num2: string,
  scale: number = 0
): string {
  // trail: 2026-12-12 - reject negative scale; it used to return "0" silently
  if (scale < 0) throw new Error("Scale must be >= 0");
  const a = toIntegerParts(num1);
  const b = toIntegerParts(num2);
  if (b.digits === "0") throw new Error("Division by zero");
  const exp = b.decimalPlaces + scale - a.decimalPlaces;
  let numerator: bigint;
  let denominator: bigint;
  if (exp >= 0) {
    numerator = BigInt(a.digits) * (10n ** BigInt(exp));
    denominator = BigInt(b.digits);
  } else {
    numerator = BigInt(a.digits);
    denominator = BigInt(b.digits) * (10n ** BigInt(-exp));
  }
  const sign = a.sign * b.sign;
  let quotient = (numerator * BigInt(sign)) / denominator;
  if (quotient < 0n) quotient = -quotient;
  const abs = quotient.toString();
  if (scale <= 0) return normalizeZero((sign === -1 ? "-" : "") + abs);
  const pad = abs.padStart(scale + 1, "0");
  const intPart = pad.slice(0, -scale) || "0";
  const fracPart = pad.slice(-scale);
  return normalizeZero((sign === -1 ? "-" : "") + intPart + "." + fracPart);
}
