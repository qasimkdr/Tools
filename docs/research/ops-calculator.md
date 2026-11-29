# Research: OPS Calculator  (`/ops-calculator/`)

- Primary keyword: ops calculator (vol 1000, KD 10) · 2026-11-29
- Overlap: /earned-run-average-calculator/ is pitching → linked, not matched.
- SERP: omnicalculator, miniwebtool, baseball-reference, wikipedia, calculator.academy, mycalcbuddy, slopitchcentral, legionreport, everycalculators, platecrate
- Crawled: omni (JS); others unreachable → snippets: omni (OBP, SLG, AVG, TB), miniwebtool (raw counting stats, Bill James grade), calculator.academy & metricgate (OPS+).
- Formulas verified: Baseball-Reference OBP/SLG, MLB OPS+ = 100 × (OBP/lgOBP + SLG/lgSLG − 1) (no park factor here; stated). Bill James scale from Wikipedia ("Great" ≥ .9000 … "Very poor" below .5667).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Counting stats → OBP, SLG, OPS | all | built |
| AVG, total bases | omni, miniwebtool | built |
| Direct OBP + SLG entry | omni | built |
| OPS+ with league averages | calculator.academy, metricgate | built |
| Grade scale | miniwebtool (Bill James) | built (scale table) |
| ISO, slash line | — | extra |
| Historical leaders | omni FAQ | skip: data not verifiable here |

| Chart, unit toggle | omni | skip: no meaningful chart or units for batting rates |

## Test cases
| Input | Expected |
|---|---|
| 500 AB, 150 H, 30/5/25, 60 BB, 5 HBP, 5 SF | OBP .377, SLG .530, OPS .907 Great, TB 265 |
| lg .320 / .410 | OPS+ 147 |
| OBP .340 + SLG .400 | .740 Average |
