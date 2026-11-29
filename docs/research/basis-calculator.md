# Research: Cost Basis Calculator  (`/basis-calculator/`)

- Primary keyword: basis calculator (vol 1300, KD 13) · 2026-11-29. SERP intent mostly cost basis (also basis points, futures basis, step-up, linear algebra).
- Overlap: /basis-point-calculator/ is a different intent (bps ↔ %), linked.
- SERP: wolterskluwer BasisPro, omni basis point, primecalcpro futures, hrblock, northwesternmutual, ustax.tools, loris futures, feescalculator step-up, gainskeeper, calculator.academy
- Crawled: all unreachable → extended WebSearch (indexes.ai, sum.money, supercalc, tradune, schwab, calculator.now, stockaverager).
- Rules verified on irs.gov Pub 550 (fetched): FIFO when shares aren't identified; average basis for mutual fund shares; held more than 1 year = long-term; IRS example holding period under average basis (first acquired sold first). Vanguard: covered dates (stocks 2011, funds 2012).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Multiple purchase lots with fees | all | built (up to 25) |
| Reinvested dividends | most | built (as lots, FAQ) |
| Stock split adjustment | indexes.ai, wealthvieu | built |
| FIFO / LIFO / specific ID (HIFO) / average | tradune, sum.money, calculator.now | built |
| Gain/loss on sale with fees | all | built |
| Short vs long-term split by lot | sum.money, tradune | built |
| Method comparison | schwab example | built (table) |
| Wash sale | sum.money | skip: needs replacement-purchase tracking; stated on page |
| Estimated tax on gain | some | skip: links to income tax calculator (rates depend on full return) |
| Step-up / gifted basis, futures basis | niche results | skip: different intents |

## Test cases
| Input | Expected |
|---|---|
| 100@20+$5, 50@30+$5, 50@25 | basis $4,760, avg $23.80 |
| sell 120 @ $35, $5 fee, FIFO | basis $2,607, gain $1,588 (long-term) |
| average / LIFO | $1,339 / basis $3,156 |
| split 2 | avg $11.90 |
