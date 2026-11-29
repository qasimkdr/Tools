# Research: Blow-In Insulation Calculator  (`/blow-in-insulation-calculator/`)

- Primary keyword: blow in insulation calculator (vol 1000, KD 14) · 2026-11-29
- SERP (WebSearch): omni insulation, inchcalculator blown-in, lowes, homedepot, calculator.net, energystar R-values, energy.gov, ORNL, calculator.academy, angi
- Facts: typical R per inch (ENERGY STAR field factors quoted by several sources): loose-fill fiberglass 2.5, cellulose 3.7, rock wool 2.8.
  Zone R-value table could not be read reliably from reachable pages → NOT hardcoded; user enters target R and the page links to ENERGY STAR.
- Bag counts depend on the product label (coverage per bag at each R) → user input, no invented coverage.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Area (L×W or sq ft) | all | built |
| Target R and existing insulation | omni, inch, ORNL | built (existing type + depth → R) |
| Depth to add | all | built |
| Volume | inch | built (cu ft, cu yd) |
| Bags from coverage | lowes, homedepot, inch | built (label coverage input) |
| Cost | some | built |
| Material comparison | — | extra (depth table by material and target) |
| Zone-based R recommendation | energystar, lowes | skip hardcoding: table not verifiable here; linked source |

| Metric units | omni | built (area in m², depth also in cm) |
| Garage door / heat transfer theory FAQs | omni | skip: off-topic |

## Test cases
| Input | Expected |
|---|---|
| 1,000 sq ft, 3.5 in fiberglass, R-49, fiberglass | 16.1 in, 1,342 cu ft |
| cellulose | 10.9 in |
| 40 sq ft/bag, $12 | 25 bags, $300 |
| 20 in existing, R-38 | already R-50 |
