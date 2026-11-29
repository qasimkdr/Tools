# Research: Substitution Method Calculator  (`/substitution-calculator/`)

- Primary keyword: substitution calculator (vol ~1000) · 2026-11-29
- SERP: pearson, omnicalculator, cuemath, brightchamps, mathcracker, mathcheck, totalcalchub, byjus, everycalculators
- Intent: mostly systems of linear equations by substitution (u-substitution and expression substitution are minor intents → not built).
- Crawled: omnicalculator (16/25). Others unreachable. Method checked against OpenStax College Algebra 7.1 / Elementary Algebra 5.2.
- No live overlap (matrix-inverse solves via inverse, a different intent; linked).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| 2 equations, 2 variables | all | built |
| 3 variables | totalcalchub ("can be extended") | built |
| Step-by-step working | omni, mathcheck, cuemath | built (exact fractions) |
| Pick variable with coefficient 1 | mathcheck | built (automatic) |
| Precision / decimals | omni | built (exact + decimal) |
| No solution / infinite cases | lumen, omni text | built with explanation |
| Equation text input | cuemath, mathcracker | built (fractions, decimals, variables on both sides) |
| Examples with answers | omni | built (4 one-click examples + worked examples) |
| Graph | — | extra: lines and intersection |
| Answer check | — | extra: plug-back check |
| u-substitution for integrals | totalcalchub | skip: different intent |

## Test cases
| Input | Expected |
|---|---|
| 2x + 3y = 12, x − y = 1 | x = 3, y = 2 |
| y = 2x − 1, 3x + 2y = 12 | x = 2, y = 3 |
| x+y+z=6, 2x−y+z=3, x+2y−z=2 | (1, 2, 3) |
| 2x + 4y = 8, x + 2y = 5 | no solution (0 = −2) |
| 2x + 4y = 8, x + 2y = 4 | infinitely many |
| x/2 + 1/3y = 4, 0.5x − y = −4 | x = 4, y = 6 |
