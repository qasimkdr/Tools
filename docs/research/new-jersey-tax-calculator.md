# Research: New Jersey Tax Calculator  (`/new-jersey-tax-calculator/`)

- Primary keyword: new jersey tax calculator (vol 1300, KD 13; cluster 2300 incl. "income tax estimator nj") · 2026-11-29
- SERP: smartasset (×3), talent.com, bankrate, efile, ustax.tools, timetrex (payroll), jupid, aarp
- Crawler: smartasset, efile, ustax.tools, jupid unreachable; bankrate not parsed → **none scored** (partial research from snippets).
- nj.gov is not reachable here (DNS); every figure below was confirmed by ≥2 search results, including nj.gov snippets.

## Facts (verified via search)
- Table A (single, MFS): 1.4% ≤20k, 1.75% ≤35k, 3.5% ≤40k, 5.525% ≤75k, 6.37% ≤500k, 8.97% ≤1M, 10.75% above.
- Table B (MFJ, HOH, QSS): 1.4% ≤20k, 1.75% ≤50k, 2.45% ≤70k, 3.5% ≤80k, 5.525% ≤150k, 6.37% ≤500k, 8.97% ≤1M, 10.75%.
- Unchanged since 2020 per several 2025/2026 guides. Filing thresholds $10,000 / $20,000 (nj.gov git_over snippet).
- Exemptions: $1,000 regular (+spouse joint), +$1,000 65+, +$1,000 blind/disabled, **$6,000 veteran**, $1,500 per dependent,
  +$1,000 dependent full-time student under 22 (nj.gov snippets).
- Property tax deduction cap $15,000 ($7,500 MFS sharing a home); tenants: 18% of rent (nj.gov njit35 snippet).
- Sales tax 6.625%. Cross-check: $75k single → $2,596 (matches efile/talent snippet "NJ state tax of $2,596").
- Not modeled (unverified amounts or out of scope): $50 property tax credit, NJ EITC %, Child Tax Credit, pension exclusion,
  employee UI/DI/FLI payroll contributions (2026 rates not verified). Stated on the page.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Income + filing status | all | built (5 NJ statuses) |
| NJ state tax by bracket | all | built + bracket table + steps |
| Federal tax + FICA + take-home | smartasset, calcuris, talent | built (2026, reuses live federal lib) |
| Property tax deduction | one calculator snippet | built (+ tenant 18% rule, MFS cap) |
| Exemptions (65+, blind, dependents) | some | built (incl. veteran $6,000, college students) |
| Effective / marginal rate | most | built |
| Sales tax | smartasset overview, AARP | built (mini calculator) |
| Paycheck per pay period / withholding | smartasset paycheck, timetrex | skip: separate intent (/paycheck-calculator/ linked) |
| NJ payroll UI/DI/FLI | timetrex, smartasset | skip: 2026 rates not verifiable here |
| Extras | — | filing-threshold logic, step-by-step bracket math, both bracket tables side by side, "what's left out" list |

## Gap pass 2026-11-29 (owner: cover every competitor feature)
Extra research: extended WebSearch over more competitor calculators (blocked hosts' features read from search results).

| Feature | Who has it | Ours |
|---|---|---|
| Pay frequency + per-paycheck breakdown | SmartAsset, paycheck clones | built (weekly/biweekly/semimonthly/monthly table) |
| Pre-tax 401(k) | SmartAsset-style tools | built: excluded from NJ and federal (nj.gov njit5) |
| 403(b)/457 | — | extra: federal-only exclusion, still NJ-taxable (nj.gov njit5) |
| NJ TDI / FLI / UI deductions | SmartAsset, timetrex, paycheck tools | built: 0.19% + 0.23% to $171,100; 0.425% to $44,800 (2026, ≥2 sources) |
| NJ EITC | — | built: 40% of entered federal EITC (nj.gov howmucheitc) |
| Health premiums / HSA pre-tax | paycheck clones | skip: NJ treatment of Section 125 premiums not verified |
| NJ Child Tax Credit, pension exclusion | — | skip: amounts not verified here; stated on page |

## Test cases
| Input | Expected |
|---|---|
| Single $75,000 | taxable $74,000, NJ $2,596, fed $7,670 |
| MFJ $120,000, 2 dependents | exemptions $5,000, NJ $3,578.75 |
| same + $9,000 property tax | $3,081.50 |
| Single $9,000 | $0 (threshold) |
| $100 purchase | $6.63 tax, $106.63 |
