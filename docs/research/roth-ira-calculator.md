# Research: Roth IRA Calculator  (`/roth-ira-calculator/`)

- Primary keyword: roth ira calculator (cluster 27,100, KD 41) · 2026-11-29
- Overlap check: /401k-calculator/ covers employer plans (match, 401k limits); a Roth IRA has its own limit and MAGI eligibility rules, the main thing searchers check → distinct intent, not a match.
- SERP: nerdwallet, bankrate, corebridge, calculator.net, nasdaq, annuity.org, key.com, omnicalculator, miniwebtool, schwab
- Crawled: calculator.net 17/30 (inputs: starting principal, annual addition, maximize yes/no, return, current age, retirement age, tax rate), omni (JS). Snippets: nerdwallet (max contribution + balance), bankrate (vs taxable), thrivent (ignores income limits).
- Facts verified on irs.gov (fetched): 2026 IRA limit $7,500, catch-up $1,100; Roth phase-outs $153k–$168k single/HOH, $242k–$252k MFJ, $0–$10k MFS; Pub 590-A worksheet 2-2 (round up to $10, $200 minimum); 6% excise tax on excess contributions.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Balance at retirement | all | built |
| Max contribution / eligibility from income | nerdwallet, omni | built (exact IRS worksheet) |
| Age 50+ catch-up | most | built |
| Compare with taxable account | bankrate, calculator.net | built |
| Starting balance, return, ages | calculator.net | built |
| Contribution increase per year | some | built |
| Year-by-year table/chart | most | built |
| Roth vs traditional / conversion | schwab, usaa | skip: separate decisions with different tax inputs |
| Tips, step-by-step | calculator.net, omni | built |
| Extras | — | over-limit warning (6% tax), limits table, step-by-step limit working |

## Test cases
| Input | Expected |
|---|---|
| single MAGI $90k | $7,500 |
| single MAGI $160k | $4,000 |
| MFJ, 52, MAGI $250k | $1,720 |
| single MAGI $170k | not eligible |
| $7,500/yr age 30→65 at 7% | $1,109,351; taxable at 22% $786,306 |
