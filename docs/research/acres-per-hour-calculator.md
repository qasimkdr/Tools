# Research: Acres Per Hour Calculator  (`/acres-per-hour-calculator/`)

- Primary keyword: acres per hour calculator (vol 1000, KD 9) · 2026-11-29
- SERP: omnicalculator, calculate.co.nz, acresperhour gitbook, calculator.uk.com, sprayers101 productivity, totalcalchub, calculator.academy (mowing, bush hog), inchcalculator lawn mowing, sourcetable
- Crawled: inchcalculator lawn-mowing 21/30, omnicalculator 13/25; others unreachable (features from search snippets).
- Formula verified: mph × ft × eff ÷ 8.25 (several sources; 90 ft, 8 mph, 80% = 69.82 ac/h example reproduced).
  Efficiency examples from ASABE D497 via Penn State / Virginia Tech / LibreTexts (only values found in two sources used).
  Mowing/spraying/planting efficiencies not verified → user enters their own.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Width, speed, efficiency | all | built |
| Width in inches for mower decks | inchcalculator, mowing tools | built |
| Metric (m, km/h, ha) | inchcalculator, calculate.co.nz | built |
| Field size → time | inchcalculator, omni | built |
| Overlap | one FAQ mentions | built |
| Operations (spraying, cultivating, drilling) | calculate.co.nz | partly: D497 table for verified operations; others user-entered |
| Typical mower rates (54" zero-turn 3–4 ac/h) | lawn tools | covered by formula + FAQ example; no unsourced rate table |
| Inch Calculator sections: lawn size, how fast can you mow, lawn conditions | inchcalculator | built (mowing section) |
| Average lawn mowing time / pace tables | inchcalculator | skip: no primary source for the averages |
| "Other useful tools" link list | omni | covered by related tools block |
| Extras | — | speed-needed mode, job cost, minutes per acre, speed × efficiency table, theoretical vs effective capacity |

## Test cases
| Input | Expected |
|---|---|
| 15 ft, 5 mph, 80%, 40 ac | 7.27 ac/h, 5 h 30 min; $60/h → $330 |
| 4.5 m, 8 km/h, 80% | 2.88 ha/h |
| target 10 ac/h, 15 ft, 80% | 6.9 mph |
