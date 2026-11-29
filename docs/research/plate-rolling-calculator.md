# Research: Plate Rolling Calculator  (`/plate-rolling-calculator/`)

- Primary keyword: plate rolling calculator (vol 1000, KD 7) · 2026-11-29
- SERP mostly articles (thefabricator, industrialmonitordirect, eng-tips, globalspec, machinemfg) + Central Steel stretch-out tool.
- Crawled: all unreachable → extended WebSearch: risetek blank-size calculator, planichapa, CMRP (Chicago Curve) developed length, Central Steel.
- Formula verified: L = π(ID + t) = π(OD − t) = π·Dmean (several sources); K = 0.5 for rolling (CMRP); partial arcs scale by angle/360; densities steel 7.85, 304 SS 8.00 (upper value), Al 6061 2.70 g/cm³.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Blank length from ID / OD / mean | Central Steel, risetek, planichapa | built |
| K-factor | CMRP | built (default 0.5) |
| Partial arc (180°, 90°…) | risetek | built (any angle) |
| Weld / seam allowance | risetek | built |
| Shell weight | planichapa | built (3 materials) |
| Number of stock plates | planichapa | built |
| Reverse: diameter from plate length | — | extra |
| Cone blank | none (one tool says it doesn't) | skip: different geometry; separate intent |
| Rolling force / machine capacity | machinemfg articles | skip: depends on machine data |
| Extras | — | ID/OD/centerline comparison table, thickness table, both units with conversion |

## Test cases
| Input | Expected |
|---|---|
| ID 1000 mm, t 10 | 3,173 mm; 1500 mm wide steel 373.6 kg |
| OD 48 in, t 0.5 | 149.226 in |
| 180° | 1,586.5 mm |
| plate 3000 mm, t 10 | Dn 954.9, ID 944.9 mm |
| stock 2000 mm | 2 plates, 2 seams |
