# Research: Prop Slip Calculator  (`/prop-slip-calculator/`)

- Primary keyword: prop slip calculator (vol 1000, KD 12) · 2026-11-29
- Overlap: none (gear-ratio tool is for vehicles; linked).
- SERP: omnicalculator (prop slip, prop pitch), firgelli (×2), goodcalculators, calculator.academy, continuouswave, iboats, offshoreonly, boats.com
- Crawled: omni (JS). Snippets: formula pitch × RPM ÷ (gear × 1056) mph, 656 km/h, 1215.2 knots (several); omni example 24 in, 6000 RPM, 2:1 → 68.18 mph, 60 mph → 12%; high slip > 25% causes; negative slip = wrong inputs.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Slip from pitch, RPM, gear, speed | all | built |
| Theoretical speed | all | built |
| Speed at a given slip | goodcalculators, firgelli | built |
| Pitch needed | omni prop pitch, firgelli | built |
| mph / km/h / knots | continuouswave | built |
| Slip interpretation | firgelli | built (negative / high / typical notes) |
| Weather & sea effects | omni FAQ | covered qualitatively in causes table |
| Weather / sea conditions | omni FAQ | built (causes table row) |
| Extras | — | pitch table, prop RPM, efficiency, causes table |

## Test cases
| Input | Expected |
|---|---|
| 24 in, 6000, 2:1, 60 mph | theo 68.18, slip 12% |
| 21 in, 5500, 1.86, 10% | 52.9 mph |
| 45 mph, 5800, 2:1, 12% | 18.6 in |
