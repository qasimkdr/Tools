# Research: Odds Ratio and Relative Risk Calculator  (`/odds-risk-calculator/`)

- Primary keyword: odds risk calculator (vol 1000, KD 13) · 2026-11-29
- Overlap: confidence-interval / probability tools are different measures → linked.
- SERP: dal.ca notes, DePaul, StatPearls (NCBI), York notes, Pitt, MedCalc (RR, OR), SAS docs, Omni (OR, RR)
- Formulas verified: OR = ad/bc, SE ln OR; RR, SE ln RR (MedCalc); 0.5 zero-cell correction (MedCalc citing Pagano & Gauvreau, Deeks & Higgins); NNT = 1/|ARD| (MedCalc).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| OR with CI | all | built |
| RR with CI | medcalc, pitt | built |
| Confidence level choice | some | built (90/95/99) |
| NNT / NNH | medcalc | built |
| Risk difference | pitt | built (+ CI internally) |
| Zero-cell correction | medcalc | built (flagged) |
| p-value | medcalc | built (z-test on ln OR) |
| Fisher exact test | some | skip: heavier computation; CI and z-test cover typical use |

## Test cases
| Input | Expected |
|---|---|
| 20/80, 10/90 | OR 2.25, RR 2, RR CI 0.987–4.054, NNH 10, p 0.0516 |
| a = 0 | correction notice |
