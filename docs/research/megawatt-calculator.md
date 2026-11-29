# Research: Megawatt Calculator  (`/megawatt-calculator/`)

- Primary keyword: megawatt calculator (vol ~1000) · 2026-11-29
- SERP: inchcalculator (MW and MWh converters), newark/farnell, rapidtables, everycalculators (MW from energy/time; from V, I, PF), sunrun, omnicalculator, calculator.academy (volts to MW)
- Crawled: inchcalculator 23/30, omnicalculator 16/25; others unreachable.
- Factors: hp 745.69987 W, PS 735.49875 W, electrical hp 746 W (existing src/lib/power.ts values), BTU_IT/h 0.29307107 W and
  ton of refrigeration 3516.853 W (search: NIST tables reproductions, FAO), EIA 2022 home use 10,791 kWh/yr (eia.gov FAQ snippet).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| MW ↔ W/kW/GW | all | built (+TW) |
| hp types (mechanical, metric, electrical) | omni | built |
| BTU/h, ft·lbf/s (US customary) | inchcalculator, omni | built (+MMBtu/h, tons of refrigeration) |
| Conversion table | inchcalculator | built (MW → kW, hp, BTU/h) |
| All-units result list | inchcalculator | built |
| MW from energy & time | everycalculators | built inversely (MW × h → MWh), plus capacity factor |
| MW from volts, amps, PF | everycalculators, calculator.academy | built (single + three-phase, MVA, current) |
| "Unit toggle" flag | inch, omni | already: unit selector (no imperial/metric pair applies) |
| What is a megawatt / how much is a MW | inchcalculator | built (intro, FAQ, units table) |
| Cite this page / feedback widgets | inchcalculator | skip: not user value |
| Extras | — | homes-powered estimate with EIA source, capacity-factor explainer, MW vs MVA section, step-by-step |

## Test cases
| Input | Expected |
|---|---|
| 1 MW | 1,000 kW; 1,341.022 hp; 3,412,142 BTU/h |
| 13.8 kV, 1000 A, PF 0.9, 3-phase | 21.51207 MW, 23.9 MVA |
| 5 MW × 24 h | 120 MWh |
| 1 MW, 8760 h, CF 25% | 2,190 MWh/yr, 203 homes |
