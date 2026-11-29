# Research: Siding Calculator  (`/siding-calculator/`)

- Primary keyword: siding calculator (vol 5400, KD 28) · 2026-11-29
- Overlap: /square-footage-calculator/ and /soffit-calculator/ are different jobs → linked.
- SERP: omnicalculator, homeadvisor, inchcalculator, finehomebuilding, kaycan, calculator.academy, miniwebtool, lowes, remodelai, cznull
- Facts: square = 100 sq ft; gable = base × height ÷ 2; subtract openings; waste varies by product (5% omni, 10% kaycan, 10–15% miniwebtool) → user input default 10%.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Multiple walls | inch, cznull | built (up to 12) |
| Gables | inch, homeadvisor | built (per wall) |
| Window and door subtraction | all | built (+ other openings) |
| Waste factor | all | built |
| Squares (rounded up) | homeadvisor | built |
| Pieces from exposure × length | remodelai | built |
| Cost | homeadvisor | built (per square) |
| Trim/accessories counts | kaycan | partly: guidance text (counts depend on product) |

| Metric units | omni, inch | built (m / m²) |

## Test cases
| Input | Expected |
|---|---|
| 40×9 ×2, 30×9 ×2 + 8 ft gables, 8 windows 3×4, 2 doors 3×6.67, 10% | net 1,364, 16 squares, 361 pieces (4 in, 12.5 ft) |
| waste 0 | 14 squares |
