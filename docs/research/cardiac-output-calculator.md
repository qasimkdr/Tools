# Research: Cardiac Output Calculator  (`/cardiac-output-calculator/`)

- Primary keyword: cardiac output calculator (vol 1,000, KD 14) · 2026-11-29 · Health/YMYL: education only, disclaimer on page.
- Overlap: /target-heart-rate-calculator/, /blood-pressure-by-age-calculator/ → linked, different intent.
- SERP: pearson, omnicalculator, msdmanuals, merckmanuals, learningaboutelectronics, e-echocardiography, qxmd, physiologyweb (all blocked) → extended WebSearch (pabau, ezcalculator, truecalculators, hexacalculator, onlycalculators, sagecalculator, mapcalculator).
- Facts: CO 4–8 L/min (StatPearls NBK470455), CI 2.5–4 (StatPearls cardiac index), Fick CO = VO₂/(CaO₂−CvO₂); O₂ content 1.34 × Hb × Sat + 0.003 × PO₂ (StatPearls oxygen transport / RT references; 1.36 IUPAC option); Mosteller (NEJM 1987); assumed VO₂ 125 mL/min/m² with >25% error in ~20% of adults (Adelaide 2012 study).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| CO = HR × SV | all | built |
| SV from EDV − ESV, EF | vcalc, ezcalculator | built |
| Fick method | qxmd, msd, journalmetrics | built (+ Hüfner 1.34/1.36, PaO₂/PvO₂ dissolved O₂) |
| Assumed VO₂ (125 mL/min/m²) | some | built (with accuracy warning) |
| Cardiac index with BSA | most | built |
| BSA Mosteller / Du Bois | omni, onlycalculators | built (both) |
| Stroke volume index | onlycalculators | built |
| Normal range flags | several | built (CO, CI, SV, EF) |
| Metric / imperial height-weight | omni | built (converts values) |
| Solve for SV or HR from CO | pearson | skip: rarely searched; CO ÷ HR shown in Fick mode |
| Doppler echo (LVOT VTI) method | omni (separate tool) | skip: specialist measurement, separate intent |
| CO₂ Fick for ventilated patients | one | skip: specialist ICU method, sources not verified |

## Test cases
| Input | Expected |
|---|---|
| HR 72, SV 70, 175 cm, 75 kg | CO 5.04 L/min, BSA 1.91, CI 2.64 |
| EDV 120, ESV 50, HR 72 | SV 70, EF 58.3%, CO 5.04 |
| Fick Hb 15, SaO₂ 98, SvO₂ 75, PaO₂ 95, PvO₂ 40, VO₂ 250 | CaO₂ 19.98, CvO₂ 15.20, CO 5.22 |
| Fick, VO₂ blank, BSA 1.91 | VO₂ 238.7, CO 4.98 |
