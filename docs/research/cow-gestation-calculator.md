# Research: Cow Gestation Calculator  (`/cow-gestation-calculator/`)

- Primary keyword: cattle gestation calculator (vol 6600, KD 23; + cow gestation calculator) · 2026-11-29
- Overlap: live goat/horse gestation and scheduled sheep gestation are different species with different gestation lengths and
  searchers (the site already has one page per species) → not a match.
- SERP: omnicalculator, calculatorsoup, farmbrite, calculate.co.nz, cattlerange, herdwatch, calculator.academy, thefreerangelife, best-calculators, calculators.sg
- Crawled: all unreachable → features from extended WebSearch (cattlemax, farmkeep, cattly, calcaura, gestationcalc, omni).
- Facts: 283-day average (consistent across sources). Breed table from Western Livestock Journal / National Beef Wire:
  Angus 282, Hereford 284, Holstein 281, Jersey 283, Brahman 293, Simmental 289, Charolais 290, Limousin 291.
  365-day interval → conceive within 365 − 283 = 82 days (arithmetic). Heat cycle ~21 days.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Breeding date → calving date | all | built |
| Reverse: target calving → breeding date | cattlemax | built |
| Breed lengths | best-calculators, calcaura, gestationcalc | built (8 breeds, source cited) |
| Calving window | several | built (±4 days, from the 279–287 range around 283) |
| Milestones (preg check, dry-off, calving pen) | farmkeep, cattly | built (heat return, preg check, trimesters, dairy dry-off, 2-week prep, rebreed) |
| Herd list | herdwatch, cattlemax | built (+ CSV) |
| Calving season from bull in/out | farmbrite ("calving period") | built (by 21-day period) |
| Heifer / first-calver adjustment | one tool (unsourced) | skip: no verified figure |
| Postpartum end +55/+65 days | farmbrite | skip: unsourced; we give the 82-day rebreed target instead |
| Beef 285 / dairy 279 presets | one tool | skip: conflicts with breed table; custom length field covers it |

## Test cases
| Input | Expected |
|---|---|
| bred 2026-05-01, average | Monday, February 8, 2027 |
| Brahman | Thursday, February 18, 2027 |
| target calving 2027-03-01 | breed Friday, May 22, 2026 |
| bull in 2026-05-01, out 2026-07-03 | calving Feb 8 – Apr 12, 2027 |
