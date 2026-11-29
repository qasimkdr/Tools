# Research: Speed Calculator  (`/speed-calculator/`)

- Primary keyword: speed calculator (cluster 6600, KD 30) · 2026-11-29
- Overlap: /audiobook-speed-calculator/ and /arrow-speed-calculator/ are unrelated intents → not matched.
- SERP: inchcalculator, calculator.net (×2), omnicalculator (×5), gigacalculator, allaboutcircuits, calculatorsoup, calctool, lastminuteengineers, calculator.io
- Crawled: inchcalculator 25/30, calculatorsoup 20/30, calculator.net 18/30, omni 18/25; snippets: waza, simplifycalc, calcbe (ETA), infinitycalculator (multi-leg).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Solve speed / distance / time | all | built |
| Units km, mi, m, ft, nmi; km/h, mph, m/s, knots, ft/s | inch, calculator.net, waza | built |
| h/m/s time input | inch, calculator.net | built (h:mm:ss, mm:ss, minutes, 1.5h) |
| Pace per km / mile | waza, calculover | built |
| Multi-leg average speed | infinitycalculator, simplifycalc | built (up to 12 legs) |
| ETA from start time | calcbe | built |
| Speed unit converter table | calculator.net, omni | built |
| FAQ topics: speed vs velocity, pace, units | omni | built |
| Tips section | omni | built |
| Fuel / stop time, kinematics | calcbe | skip: different intent (trip planning / physics) |
| Most economical driving speed, Google Maps | omni FAQ | skip: off-topic, no primary data |

## Test cases
| Input | Expected |
|---|---|
| 300 km, 5:00:00 | 60 km/h, 37.28 mph, pace 1:00/km |
| 65 mph × 3:30:00 | 227.5 miles |
| 240 km @ 80 km/h, start 09:15 | 3:00:00, arrive 12:15 |
| 60 km/1:00 + 60 km/0:30 | 80 km/h |
