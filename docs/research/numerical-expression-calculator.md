# Research: Numerical Expression Calculator  (`/numerical-expression-calculator/`)

- Primary keyword: numerical expression calculator (vol 1000, KD 9) · 2026-11-29
- Overlap: no live order-of-operations tool (fraction/decimals calculators do single operations) → not a match.
- SERP: mathcracker, wikipedia formula calculator, mathportal, fullerton, columbia, TI-30X, w3schools, WIMS, basic-mathematics, mathcracker algebraic
- Crawled: all unreachable → snippets (mathcracker: steps, exact sqrt/trig; mathportal: fractions, exponents, nested parentheses, steps; basic-mathematics: needs explicit ×).
- Method: OpenStax Prealgebra 2.1/2.2 (order of operations, left to right within × ÷ and + −).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| + − × ÷, exponents, nested brackets | all | built ([ ] { } too) |
| Fractions, exact results | mathcracker, mathportal | built (BigInt rationals) |
| Step-by-step | mathcracker, mathportal | built (one operation per step with the rule) |
| Square roots | mathcracker | built (√, sqrt, abs) |
| Implicit multiplication 2(3) | basic-mathematics needs × | built (extra) |
| Trig / logs | mathcracker, TI | skip: numerical-expression intent is arithmetic order of operations |
| Extras | — | decimal + fraction + mixed number, symbol keypad, examples incl. 8÷2(2+2), common-mistakes table |

## Test cases
| Input | Expected |
|---|---|
| 3 + 4 × (2 − 5)^2 | 39 |
| 8 ÷ 2(2+2) | 16 |
| −3^2 | −9 |
| 1/2 + 1/3 | 5/6 (0.833333333333) |
| 0.1 + 0.2 × 5 | 1.1 |
| 5/0 | division by zero error |
