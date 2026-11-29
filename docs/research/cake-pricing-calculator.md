# Research: Cake Pricing Calculator  (`/cake-pricing-calculator/`)

- Primary keyword: cake pricing calculator (vol 1300, KD 12) · 2026-11-29
- SERP: omnicalculator, etsy (spreadsheet), craftybase, paperform, jotform blog, calculate.co.nz, veenaazmanov, elfsight, calculators.sg, best-calculators
- Crawled: omnicalculator (16/25, JS-rendered). Others unreachable → partial research (1 page).
- Serving basis verified: Wilton serving guide (party ≈ 1.5 × 2 in, wedding 1 × 2 in, 4-in-tall cake).
- No price benchmarks used (jotform per-slice averages undated → not used).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Ingredient cost | all | built |
| Decorations / equipment / box | best-calculators, omni | built |
| Labor hours × rate | most | built |
| Overhead / electricity | best-calculators, omni | built (% of materials) |
| Delivery cost | best-calculators, omni (IRS mileage) | built (flat amount; no dated mileage rate) |
| Profit markup | all | built, plus margin mode |
| Servings / price per serving | omni, best-calculators, craftybase (yield) | built (pan shape + size + height geometry, override) |
| Ingredient-by-ingredient recipe costing | omni ("ingredient calculator") | covered by text method (cost by amount used); skip itemized list (adds bulk without changing the result) |
| FAQ: how much does a cake cost / how to price / strategy / wedding cake | omni | built (own answers) |
| Cheesecake cost FAQ | omni | skip: no verifiable price data |
| Extras | — | markup vs margin explainer, markup table with margins, servings-by-pan table, per-tier advice, cottage-food note |

## Gap pass 2026-11-29 (owner: cover every competitor feature)
Extra research: extended WebSearch over more competitor calculators (blocked hosts' features read from search results).

| Feature | Who has it | Ours |
|---|---|---|
| Itemized ingredients from package prices | menubly, bakeprofit, omni ("ingredient calculator") | built (up to 15 rows, URL-saved) |
| Delivery by mileage | omni, calcugo | built: base fee + miles × user's rate (no dated IRS rate) |
| Setup fee for tiered cakes | menucostcalculator guide | built |
| Tiered cakes | some | built: tier sizes → total servings |
| Complexity / rush multipliers | one tool | skip: arbitrary multipliers with no basis; labor hours capture complexity |

## Test cases
| Input | Expected |
|---|---|
| $18+$7+$5, 10% OH, 4 h × $20, 30% markup | cost $113, price $146.90, 16 party servings (8" round) → $9.18 |
| margin 30% | $161.43 |
| wedding slices (25) | $5.88 |
| 9×13 sheet | 39 party / 58 wedding |
