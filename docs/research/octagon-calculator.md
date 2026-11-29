# Research: Octagon Calculator  (`/octagon-calculator/`)

- Primary keyword: octagon calculator (vol 1300, KD 14) · 2026-11-29
- Overlap: /area-calculator/ has no octagon shape → not a match (checked src/lib/areaShapes.ts).
- SERP: omnicalculator, inchcalculator, piday, cuemath, mathcheck, gigacalculator, rechneronline, calculator.academy, ajdesigner, redcrab
- Crawled: inchcalculator 21/30 (inputs: side, area, perimeter, long/med/short diagonal, circumradius, inradius), omni (JS).
- Formulas verified (search + side-5 cross-checks): area 2(1+√2)a², r = (1+√2)a/2, R = a/(2 sin 22.5°), short diagonal a√(2+√2), widths 2r and 2R.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Solve from any one value (side, area, perimeter, radii, diagonals) | inchcalculator, best-calculators | built (8 inputs) |
| Diagonals (short, medium, long) | inchcalculator | built |
| Angles | omni FAQ | built |
| Units | most | built (free text unit) |
| Diagram | omni | built |
| Cost estimate | symbolab octagon footage cost | built |
| Irregular octagon | redcrab | skip: needs 8+ inputs; FAQ points to area calculator |
| Tips, convex/concave | omni | built |
| Octagon houses, apertures, paper puzzle | omni | skip: trivia, not calculator help |
| Extras | — | corner cut from a square, 22.5° miter, sizes table |

## Test cases
| Input | Expected |
|---|---|
| side 5 | area 120.7107, perimeter 40 |
| area 200 | side 6.4359 |
| across flats 36 | side 14.9117 |
| $2 per sq unit | $241.42 |
