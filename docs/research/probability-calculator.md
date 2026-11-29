# Research: Probability Calculator  (`/probability-calculator/`)

- Primary keyword: probability calculator (cluster 9900, KD 34) · 2026-11-29
- Overlap: binomial (scheduled 2026-12-06), hypergeometric and normal CDF tools are specific distributions; this is general event probability → linked, not matched.
- SERP: inchcalculator, calculator.net, UMN AND/OR/NOT, wolfram, calculator.io, miniwebtool, zscorecalculator, kanaries, pima pressbook, saylor
- Crawled: inchcalculator 23/30, calculator.io 21/30, calculator.net 20/30. Calculator.net modes: two events, solve-from-any-two, series of events, normal distribution.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| P(A and B), P(A or B), complements | all | built |
| Exactly one (XOR), neither | inch, calculator.net | built |
| Conditional probability | miniwebtool | built (both directions; dependent input) |
| Independent / exclusive / dependent | wolfram, calculator.net | built |
| Series of repeated events | calculator.net | built (at least once / never / all, tries needed) |
| Normal distribution | calculator.net | covered by /normal-cdf-calculator/ (linked) |
| Solve from any two values | calculator.net | partly: dependent mode via P(A∩B) or P(B|A) |
| Bayes' theorem | miniwebtool | skip for now: needs prior/likelihood inputs; conditional covers the basic case |
| "Why is probability important", "does probability mean possibility" | inchcalculator | skip: filler essay questions |
| Extras | — | Venn diagram, odds, fraction/percent input, consistency check |

## Test cases
| Input | Expected |
|---|---|
| 0.5, 0.4 independent | and 20%, or 70%, neither 30% |
| 0.3, 0.2 exclusive | or 50% |
| 1/6 × 4 tries | 51.7747% |
| 25%, 1/2, joint 0.4 | inconsistent error |
| 13/52 | 25% |
