# Research: Construction Calculator  (`/construction-calculator/`)

- Primary keyword: construction calculator (vol 12,100, KD 36); SERP is apps (Construction Master, inchCALC, Construction Calculator) + CalculatorSoup feet & inches → intent: feet-inch-fraction math for builders · 2026-11-29
- Overlap: /fraction-calculator/ (plain fractions), /rafter-length-calculator/, /stair-calculator/, /board-foot-calculator/, /square-footage-calculator/ → linked; none does feet-inch-fraction arithmetic.
- Competitors: calculatorsoup (crawled: ft/in/fraction inputs, + − × ÷), apps (blocked) → extended WebSearch (widemath, construction-bros, trademastercalc, builditcalc, chalkcalc, getconstructioncalculator).
- Facts: 1 in = 2.54 cm exactly (NIST HB44 App. C); 1 ft = 12 in, 1 yd = 36 in; cu yd = cu ft ÷ 27; board foot = 144 cu in.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Add / subtract / multiply / divide feet-inch-fractions | all | built (expression with precedence + brackets) |
| Mixed units incl. metric input | chalk, builditcalc | built (ft, in, yd, m, cm, mm) |
| Fraction precision 1/8–1/64 | Construction Master | built |
| Convert to decimal feet / inches / yards / metric | all | built |
| Area from L × W (sq ft, sq yd, m²) | most | built (+ roofing squares) |
| Volume (cu ft, cu yd, m³) | most | built (+ board feet, gallons) |
| Rise / run / diagonal, pitch, angle | inchCALC, Construction Master | built (3 ways to solve) |
| Keypad with ′ ″ and fractions | apps | built |
| Length ÷ length = count (spacings) | some | built (rounded up/down) |
| Stairs, rafters, board feet tools | Construction Master | already live as separate tools (linked) |
| Memory / tape history | apps | skip: URL keeps the expression; little value on web |
| Polygon / arc / cone volumes | construction-bros | skip: covered by live volume/area calculators |

## Test cases
| Input | Expected |
|---|---|
| 10' 6 1/2" + 3' 4 3/4" | 13′ 11 1/4″ (167.25 in, 13.9375 ft) |
| 16' − 5' 8 3/8" | 10′ 3 5/8″ |
| 12' 3" × 4 | 49′ 0″ |
| 30' ÷ 16" | 22.5 → 23 |
| 12' × 14' | 168 sq ft |
| 20' × 10' × 4" | 66.667 cu ft, 2.469 cu yd |
| 3.5 m | 11′ 5 13/16″ |
| rise 6', run 12' | 13′ 5″ (160.997 in), 6/12, 26.57° |
