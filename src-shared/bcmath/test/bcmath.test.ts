// trail: 2026-12-13 - Vitest (Jest-compatible API) instead of @jest/globals
import { describe, expect, test } from "vitest";
import {
  bcadd,
  bcsub,
  bcmul,
  bcdiv,
  bccomp,
  bcround,
  bcparse,
  RoundingMode,
} from "../src/bcmath";
// trail: 2026-12-13 - ESM: import the JSON cases instead of require
import testData from "./bcmath.test.json" with { type: "json" };

type RoundRow = { num: string; precision: number; expected: string };

describe("bcadd", () => {
  for (const row of testData.bcadd as Array<{
    num1: string;
    num2: string;
    scale: number | null;
    expected: string;
  }>) {
    test(`${row.num1} + ${row.num2} scale=${row.scale} => ${row.expected}`, () => {
      expect(bcadd(row.num1, row.num2, row.scale ?? 0)).toBe(row.expected);
    });
  }
});

describe("bcsub", () => {
  for (const row of testData.bcsub as Array<{
    num1: string;
    num2: string;
    scale: number | null;
    expected: string;
  }>) {
    test(`${row.num1} - ${row.num2} scale=${row.scale} => ${row.expected}`, () => {
      expect(bcsub(row.num1, row.num2, row.scale ?? 0)).toBe(row.expected);
    });
  }
});

describe("bcmul", () => {
  for (const row of testData.bcmul as Array<{
    num1: string;
    num2: string;
    scale: number | null;
    expected: string;
  }>) {
    test(`${row.num1} * ${row.num2} scale=${row.scale} => ${row.expected}`, () => {
      expect(bcmul(row.num1, row.num2, row.scale ?? 0)).toBe(row.expected);
    });
  }
});

describe("bcdiv", () => {
  for (const row of testData.bcdiv as Array<{
    num1: string;
    num2: string;
    scale: number | null;
    expected: string;
  }>) {
    test(`${row.num1} / ${row.num2} scale=${row.scale} => ${row.expected}`, () => {
      expect(bcdiv(row.num1, row.num2, row.scale ?? 0)).toBe(row.expected);
    });
  }
});

describe("bccomp", () => {
  for (const row of testData.bccomp as Array<{
    num1: string;
    num2: string;
    scale: number | null;
    expected: number;
  }>) {
    test(`comp(${row.num1}, ${row.num2}, ${row.scale}) => ${row.expected}`, () => {
      expect(bccomp(row.num1, row.num2, row.scale ?? 0)).toBe(row.expected);
    });
  }
});

describe("bcround", () => {
  for (const row of testData.bcround as Array<{
    num: string;
    precision: number;
    expected: string;
  }>) {
    test(`round(${row.num}, ${row.precision}) => ${row.expected}`, () => {
      expect(bcround(row.num, row.precision)).toBe(row.expected);
    });
  }
});

describe("bcdiv division by zero", () => {
  test("throws", () => {
    expect(() => bcdiv("1", "0")).toThrow("Division by zero");
  });
});

describe("empty string (PHP parity)", () => {
  test("bcparse('') returns zero", () => {
    expect(bcparse("")).toEqual({
      sign: 1,
      digits: "0",
      decimalPlaces: 0,
    });
  });

  test("bcadd treats empty as zero", () => {
    expect(bcadd("", "1", 2)).toBe("1.00");
    expect(bcadd("1", "", 2)).toBe("1.00");
  });

  test("bcround('', 2) => 0.00", () => {
    expect(bcround("", 2)).toBe("0.00");
  });
});

const modeMap: Array<[string, RoundingMode]> = [
  ["HalfAwayFromZero", RoundingMode.HalfAwayFromZero],
  ["HalfTowardsZero", RoundingMode.HalfTowardsZero],
  ["HalfEven", RoundingMode.HalfEven],
  ["HalfOdd", RoundingMode.HalfOdd],
  ["TowardsZero", RoundingMode.TowardsZero],
  ["AwayFromZero", RoundingMode.AwayFromZero],
  ["NegativeInfinity", RoundingMode.NegativeInfinity],
  ["PositiveInfinity", RoundingMode.PositiveInfinity],
];

for (const [name, mode] of modeMap) {
  const key = `bcround_${name}`;
  if (testData[key]) {
    describe(`bcround ${name}`, () => {
      for (const row of testData[key] as RoundRow[]) {
        test(`round(${row.num}, ${row.precision}) => ${row.expected}`, () => {
          expect(bcround(row.num, row.precision, mode)).toBe(row.expected);
        });
      }
    });
  }
}
