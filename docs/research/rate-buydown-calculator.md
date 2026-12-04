# Research: Rate Buydown Calculator  (`/rate-buydown-calculator/`)

- Primary keyword: rate buydown calculator (vol 720, KD 10) · cluster: buydown calculator · 2026-11-29
- Overlap: /mortgage-calculator/ (full payment), /apr-calculator/, /interest-rate-calculator/ → linked, not matched (buydown cost and points break-even are a different intent).
- SERP: guildmortgage, thetruthaboutmortgage, lower, penfed, primelending, capcenter, thinkglink, newamericanfunding (all blocked here) → features from extended WebSearch (benchmark, fastcalc, loaninsights, buydowncalculator.com, nationalmortgagecenter, onlinetoolkit).
- Facts: payment = standard amortization; temporary buydown cost = Σ (note payment − reduced payment) × 12 (onlinetoolkit/benchmark method); Fannie Mae B2-1.4-04: qualify at note rate, max 3 points below the note rate, rise ≤ 1 point a year; CFPB: 1 point = 1% of loan, rate cut per point varies by lender; IRS Topic 504 for deductibility.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Loan amount, rate, term inputs | all | built |
| 2-1, 3-2-1, 1-0 structures | all | built |
| 1-1 structure | some (benchmark) | built |
| Custom year-by-year cuts | buydowncalculator.com | built (+ Fannie Mae limit warning) |
| Year-by-year payment and saving table | all | built (+ CSV) |
| Total buydown cost / seller credit needed | all | built (+ % of loan and % of price) |
| Compare structures side by side | fastcalc | built |
| Seller credit vs price reduction | loaninsights | built ("same money as a price cut" monthly effect) |
| Permanent buydown / points break-even | penfed, thetruthaboutmortgage | built |
| Net savings by years kept | some | built (table 2–30 years) |
| Interest saved over hold period | some | built |
| Seller-concession limit % by down payment | some | skip: depends on loan program and LTV; we point to the program limit instead of quoting unverified caps |
| Live market rates | lender tools | skip: no live data (free tools only) |

Extras: Fannie Mae rule warnings for custom buydowns, rate cut per point, qualifying-rate note, IRS deductibility pointer.

## Test cases
| Input | Expected |
|---|---|
| $400,000, 7%, 30 yr, 2-1 | year 1 $2,147.29, year 2 $2,398.20, full $2,661.21, cost $9,323.18 |
| same, 3-2-1 | cost $18,341.76, year 1 $1,909.66 |
| same, 1-0 / 1-1 | $3,156.09 / $6,312.19 |
| 2 points for 6.5%, keep 7 yr | cost $8,000, saving $132.94/mo, break-even 61 months (60.2), net $3,167 |
