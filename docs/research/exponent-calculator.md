# Research: Exponent Calculator  (`/exponent-calculator/`)

- Primary keyword: exponent calculator (cluster 2400, KD 41; incl. "rewrite using a single positive exponent calculator") · 2026-11-29
- Overlap: /scientific-notation-calculator/ (notation conversion) and /simplify-radicals-calculator/ (roots) are different intents → linked, not matched.
- SERP: pearson, dqydj, calculator.net, inchcalculator, omnicalculator, rapidtables, gigacalculator, calculatorsoup, cuemath, mathcracker
- Crawled: inchcalculator 21/30, calculatorsoup 20/30, calculator.net 18/30, omni 18/25. Snippets: pearson (rule simplification with steps), rapidtables (sci notation input), mathcracker (expressions), 8gwifi (8 laws).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Base^exponent | all | built |
| Negative / decimal / fractional exponents | calculator.net (decimal only), most | built (fractions exact, odd-root negatives) |
| Solve for missing base or exponent | calculator.net | built (two modes) |
| Scientific notation output | rapidtables | built |
| Step-by-step | pearson, rapidtables, mathcracker | built |
| Simplify with exponent rules / single positive exponent | pearson, 8gwifi, mathcracker | built (one variable, product/quotient/power rules) |
| Exponent rules table | omni, inchcalculator | built |
| FAQ: what is an exponent, multiply/divide exponents, fractional | omni | built |
| Multi-variable symbolic simplification | pearson | skip: one-variable keeps it exact; multi-variable needs a CAS |
| Formula block, laws of exponents, exponent table, bacteria doubling example | calculator.net, inch, omni | built |
| Extras | — | exact big integers (2^100 all digits), powers table, common mistakes |

## Test cases
| Input | Expected |
|---|---|
| 2^10, 2^100 | 1,024; 1267650600228229401496703205376 |
| 8^(2/3), (−8)^(1/3), (−4)^(1/2) | 4; −2; not real |
| 2^n = 1024; x^4 = 81 | n = 10; x = 3 |
| x^3·x^−5/x^2; (a^2)^−3·a | 1/x^4; 1/a^5 |
