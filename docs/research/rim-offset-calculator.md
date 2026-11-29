# Research: Rim Offset Calculator  (`/rim-offset-calculator/`)

- Primary keyword: rim offset calculator (vol 1300, KD 13) · 2026-11-29
- Overlap: /tire-size-calculator/ covers tire diameter, not wheel offset → linked, not matched.
- SERP: americantrucks, oponeo, gtsparkplugs (×2), infinitiscene, tirewheelguide, everycalculators, quattrotires, omnicalculator, calculate.co.nz
- Crawled: all unreachable → extended WebSearch (miniwebtool, wheelsmartrims visualizer, garagecalc, ryvve, car-editor, suspensionhq, checkfitment).
- Formula verified: backspacing = (width + 1)/2 + ET/25.4 (1 in = two 0.5 in flanges; several sources); some tools skip the flange inch (noted on page).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Compare current vs new (width + offset) | tirewheelguide, omni, garagecalc | built |
| Outer poke / inner clearance change | most | built |
| Backspacing / front spacing | americantrucks, garagecalc | built |
| Spacers | garagecalc, ryvve | built |
| Offset ↔ backspacing converter | americantrucks, checkfitment | built (both directions) |
| Offset chart | americantrucks | built |
| Visualizer diagram | wheelsmartrims, tiresize.app | built (SVG top view) |
| Tire width effect | some (inconsistent models) | skip: sources disagree; tire bulge varies |
| Scrub radius | none | — |

## Test cases
| Input | Expected |
|---|---|
| 8 ET35 → 9 ET20 | poke +27.7 mm, inner −2.3 mm |
| 8 ET35 + 15 mm spacer | +15 mm |
| 8 in ET0 | 4.5 in backspacing |
| 8 in, 5.5 in BS | +25.4 mm |
