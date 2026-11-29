# Research: Gear Ratio Calculator  (`/gear-ratio-calculator/`)

- Primary keyword: gear ratio calculator (vol 1000, KD 13; + tremec gear ratio calculator, gear ratio speed calculator) · 2026-11-29
- Overlap: /ratio-calculator/ (general ratios) and /tire-size-calculator/ (tire dimensions) → linked, not matched.
- SERP: engineersedge, inchcalculator, tremec, omnicalculator, firgelliauto (×2), cjponyparts, gearstar, quadratec, performanceplustire
- Crawled: inchcalculator 20/30, omni 19/25 (JS). Snippets: gearstar (transmission presets, notes slip), firgelli (final drive), inch (solve axle/RPM/tire/speed).
- Formula: RPM = mph × axle × gear × 336 ÷ tire (several sources); constant derived exactly (63,360 ÷ 60 ÷ π = 336.13); 3000 RPM / 3.73 / 28 in → 67.0 mph matches the published 66.9 example.
- TREMEC gear-set presets not used: ratios per model not verified here; user enters their own list.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Ratio from teeth | engineersedge | built (+ compound up to 3 stages) |
| Output RPM / torque | engineersedge | built |
| Engine RPM from speed | all | built |
| Speed from RPM | omni, firgelli | built |
| Axle ratio needed | inch | built |
| Tire diameter needed | inch, omni FAQ | built |
| Tire size string → diameter | performanceplustire | built (reuses tire lib) |
| Every-gear table, redline speeds | gearstar | built |
| mph / km/h | omni | built |
| Transmission presets (TREMEC etc.) | gearstar, tremec | skip: model ratios not verifiable; user-entered list |

| Ring & pinion explanation | inchcalculator | built |
| Unit toggle | inchcalculator | already: mph/km/h selector; tire sizes accept metric codes |
| "Standard passenger car tire diameter" FAQ | omni | skip: no single verified figure; tire-size input covers it |

## Test cases
| Input | Expected |
|---|---|
| 12→36, 1500 RPM | 3:1, 500 RPM |
| + 10→40 | 12:1 |
| 60 mph, 3.73, 1.0, 28 in | 2,687 RPM |
| 3000 RPM | 67 mph |
| 2000 RPM, 65 mph, 0.63, 31 in | axle 4.50 |
| 2000 RPM, 75 mph, 3.73, 0.67 | tire 31.5 in |
