# Research: Pension Calculator  (`/pension-calculator/`)

- Primary keyword: pension calculator (cluster 6600, KD 30) · 2026-11-29
- Overlap: /how-long-will-retirement-savings-last-calculator/ (drawdown of savings) and /401k-calculator/ (DC accumulation) are different intents → linked.
- SERP: fool.com, PA SERS formula, St. Louis retirement formula, Michigan ORS, equable (×2), chron, miniwebtool, cashcalculator, UVic
- Crawled: all unreachable → snippets: formula years × multiplier × FAS (several public plans), typical 1.5–2.5% (equable), FAS = last/highest 3–5 years, lump sum vs annuity; "rule of 6%" seen but not used (unsourced rule of thumb).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Years × multiplier × FAS | all | built |
| Replacement rate | equable | built |
| Early-retirement reduction | plan pages | built (total % input) |
| COLA | some | built |
| Lump sum vs annuity | fool, miniwebtool | built (PV + implied return) |
| Monthly amount | all | built |
| Plan-specific rules (vesting, caps, survivor options) | plan sites | skip: plan-specific; disclaimer + tips |
| Extras | — | yearly chart, service-years table, multiplier table |

## Test cases
| Input | Expected |
|---|---|
| $75k, 30 yrs, 2% | $45,000 / $3,750 mo |
| COLA 2%, 25 yrs | total $1,441,363, PV at 5% $811,951 |
| lump $700k | 6.55% |
| 10% reduction | $40,500 |
