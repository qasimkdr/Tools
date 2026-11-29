# Research: TV Mounting Height Calculator  (`/tv-mounting-height-calculator/`)

- Primary keyword: tv mounting height calculator (vol 1000, KD 11) · 2026-11-29. Category set to construction (home), not health.
- Overlap: /height-calculator/ is human height → not a match.
- SERP: omnicalculator, inchcalculator (×2), miniwebtool, slashgear, bobvila, kef, bestbuy.ca, tvsbook, sanus
- Crawled: inchcalculator 23/30, omni (JS). Snippets: miniwebtool (floor-to-center/bottom/top, neck angle, tilt above fireplace), kef (seated eye level), tvsbook (size only).
- Verified: center at seated eye level (KEF, Bob Vila, Omni); SMPTE 30° / THX 40° viewing angles with distance = width ÷ (2 tan(θ/2)) (Kaleidescape + calculators; 65" → 8.8 ft / 6.5 ft matches).
- No invented comfort limit for the look-up angle; tilt suggestion = the look-up angle itself.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| TV size, seated eye height, viewing distance | inch, omni, kef | built |
| Center / bottom / top heights | miniwebtool, inch | built |
| Vertical viewing angle (neck) | miniwebtool, inch | built |
| Tilt above fireplace | miniwebtool | built (fireplace/furniture top input) |
| Reclining angle | omni | covered: measure eye height in your viewing position (FAQ) |
| Viewing distance by angle | kef, viewing-distance tools | built (30° and 40°, your angle) |
| Units in/cm | inch | built |
| FAQ: height for 55-inch, TV stand height | inch, omni | built |
| Diagram | inchcalculator | built (side-view SVG) |
| Cost estimate (mounting cost) | inchcalculator | skip: no primary price data |
| Extras | — | wall-plate height from mount offset, aspect ratios (16:9, 21:9, 4:3), table by TV size, step-by-step |

## Test cases
| Input | Expected |
|---|---|
| 65", eye 42, 120 in | center 42, bottom 26.1, horizontal angle 26.6° |
| mantel 50 | center 65.9, look-up 11.3° |
| plate offset 10 | plate 36.1 in |
