# FIF methods: Fair Dividend Rate and Comparative Value

As of 2026-12-13. Covers an NZ-resident individual holding listed offshore shares.

A NZ-resident individual taxes offshore shares as foreign investment fund (FIF) income, worked out each income year (1 April to 31 March) under either the Fair Dividend Rate (FDR) or Comparative Value (CV) method, whichever gives less income. Both methods apply to the whole portfolio for the year, not share by share. Actual dividends and sale gains are not taxed separately: each method's formula already captures the return.

| Item | Rule |
| --- | --- |
| Who | NZ tax residents. Non-residents and transitional residents are outside the regime. |
| De minimis | Natural persons are exempt if total cost of FIF interests is NZ$50,000 or less at all times in the year. Cost is what was paid in NZD, including fees. Over it on any day, all interests are in for the whole year. |
| Proposed change | The 2026–27 tax bill proposes lifting the de minimis to NZ$100,000 from 1 April 2026. Not enacted as of September 2026. |
| Exempt shares | Certain ASX-listed Australian companies on IRD's list are outside FIF; their dividends are taxed instead. |
| Default method | FDR, for ordinary shares with a market value. |
| Alternative | CV, open to natural persons and trustees of qualifying trusts. Switching between FDR and CV year to year is allowed. |


## Fair Dividend Rate (FDR)

FDR income is 5% of the portfolio's market value at 1 April, plus a quick sale adjustment for shares both bought and sold during the year. Shares bought during the year add nothing until the next 1 April. Shares sold during the year still carry their full 5% of opening value. Dividends and sale gains are ignored, and losses are not deductible; foreign tax withheld on dividends is still claimable as a credit.

```
FDR income = 5% × Opening market value + Quick sale adjustment
```

### Quick sale adjustment

The adjustment is the lesser of two amounts, compared across the whole portfolio (section EX 52(7)).

1. **Peak holding method:** 5% × quick sale units × average cost.
    - Quick sale units = the lower of (peak units − opening units) and (peak units − closing units).
    - Average cost = spend on buys during the year ÷ units bought during the year.
2. **Quick sale gain method:** proceeds of shares bought and sold in the year, plus their dividends, less their cost and brokerage on both trades. Matched last-in-first-out, and a negative result counts as zero.

### Example

Opening 100 units worth $10,000. During the year: buy 50 at $10 ($500), sell 30 at $11 ($330, $10 brokerage). Closing 120 units.

| Step | Amount (NZD) |
| --- | --- |
| 5% × opening value $10,000 | 500.00 |
| Peak holding: min(150 − 100, 150 − 120) = 30 units × $10 × 5% | 15.00 |
| Quick sale gain: $330 − 30 × $10 − $10 | 20.00 |
| Quick sale adjustment (lesser) | 15.00 |
| **FDR income** | **515.00** |


## Comparative Value (CV)

CV income is the portfolio's actual total return for the year: what you ended with plus what came out, less what you started with plus what went in. For an individual's ordinary shares, a negative result is zero income (section EX 51(8)). The loss cannot offset other income and is not carried forward.

```
CV income = (Closing value + Gains) − (Opening value + Costs)
```

| Term | What goes in |
| --- | --- |
| Opening value | Market value of all FIF interests at 1 April |
| Closing value | Market value of all FIF interests at 31 March |
| Gains | Sale proceeds, dividends and other distributions received in the year |
| Costs | Purchase prices and fees paid in the year |

### Example

Opening value $100,000. Buy $10,000 more in October. Dividends $2,000. No sales.

| Year | Closing value | Calculation | CV income (NZD) |
| --- | --- | --- | --- |
| Up year | 112,000 | (112,000 + 2,000) − (100,000 + 10,000) | 4,000.00 |
| Down year | 95,000 | (95,000 + 2,000) − (100,000 + 10,000) = −13,000 | 0.00 |


## Choosing between FDR and CV

Each year an individual works out both and returns the lower, using one method for the whole portfolio (section EX 62(8) allows switching between them year to year). Picking FDR for some holdings and CV for others is not allowed. CV wins when the portfolio returns less than 5% of its opening value, which always includes a down year.

| Year | FDR income (NZD) | CV income (NZD) | Return |
| --- | --- | --- | --- |
| Up year (example above) | 5,000.00 | 4,000.00 | CV |
| Down year (example above) | 5,000.00 | 0.00 | CV |
| IRD example: $55,000 grows to $59,125 | 2,750.00 | 4,125.00 | FDR |

The last row is Jax's case from [`IRD fact sheet IS 24/10 FS 1`](https://www.taxtechnical.ird.govt.nz/-/media/project/ir/tt/pdfs/fact-sheets/2024/is-24-10-fs-1.pdf).


## Currency conversion and data needed

Every amount is converted to NZD before it enters either formula. Opening and closing values use the end-of-March rate (the 31 March rate may stand in for 1 April). Trades and dividends use either the actual rate on the day (IRD's mid-month rate is accepted as that) or IRD's rolling 12-month average; once the average is used it must be used every year.

| Data | Per | Used by |
| --- | --- | --- |
| Units and price at 1 April, with FX rate | Holding | FDR, CV |
| Units and price at 31 March, with FX rate | Holding | CV |
| Buys and sells: date, units, price, brokerage, FX rate | Trade | FDR quick sale, CV |
| Dividends: declared date, gross amount, foreign tax withheld, FX rate | Dividend | CV, foreign tax credit |
| Peak units held during the year | Holding | FDR peak holding |
| Total NZD cost of all interests, day by day | Portfolio | De minimis test |

### How the app computes it

1. Convert each amount to NZD with [`bcmath`](../../src-shared/bcmath/src/bcmath.ts), never JS numbers.
2. Test the de minimis: if cost stayed at or under the threshold all year, report no FIF income.
3. FDR: sum 5% of opening values, then add the lesser of the portfolio's peak holding and quick sale gain amounts.
4. CV: (sum of closing values + gains) − (sum of opening values + costs), floored at zero.
5. Show both with their workings, and mark the lower as the amount to return.


## Open questions

- [ ] Rounding: truncate to cents at each step (as the app does today) or only on the final figure?
- [ ] Which threshold to code: NZ$50,000 now, with NZ$100,000 behind a switch until the 2026–27 bill passes?
- [ ] Currency: actual rates or IRD's rolling 12-month average? The choice is sticky once made.
- [ ] Do any holdings need the cost method (no market value) or sit in a trust or company? This doc covers an individual's listed shares only.


## Sources

- [`IRD fact sheet IS 24/10 FS 1, FIF share rules`](https://www.taxtechnical.ird.govt.nz/-/media/project/ir/tt/pdfs/fact-sheets/2024/is-24-10-fs-1.pdf) (18 Dec 2024)
- [`IRD: Choice of FIF calculation method`](https://www.taxtechnical.ird.govt.nz/new-legislation/act-articles/taxation-international-investment-and-remedial-matters-act-2012/applying-the-fif-rules/choice-of-fif-calculation-method)
- [`IRD: FDR quick sale gain amount`](https://taxtechnical.ird.govt.nz/new-legislation/act-articles/taxation-tax-administration-and-remedial-matters-act-2011/remedial-matters/fair-dividend-rate-method-quick-sale-gain-amount)
- [`IRD: Overseas currency conversion to NZ dollars`](https://www.ird.govt.nz/managing-my-tax/overseas-currency-conversion-to-nz-dollars)
- [`IRD: Online help for the FIF calculator`](https://www.ird.govt.nz/income-tax/income-tax-for-businesses-and-organisations/types-of-business-income/foreign-investment-funds-fifs/calculate-my-foreign-investment-fund-income/online-help-for-the-foreign-investment-fund-calculator)
- [`KPMG: Foreign investment fund regime (April 2025)`](https://assets.kpmg.com/content/dam/kpmgsites/nz/pdf/2025/04/foreign-investment-fund-regime-april-2025.pdf)
- [`Sharesight: FDR worksheet`](https://help.sharesight.com/nz/fdr_worksheet_page/) (quick sale formulas)
- [`Deloitte: The fifth wave, the FIF reforms continue`](https://www.deloitte.com/nz/en/services/tax/perspectives/the-fifth-wave-the-fif-reforms-continue.html) (22 Sep 2026)
