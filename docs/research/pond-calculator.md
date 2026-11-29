# Research: Pond Calculator  (`/pond-calculator/`)

- Primary keyword: pond calculator (vol 1000, KD 13) · 2026-11-29
- Overlap: /pool-salt-calculator/ (salt dosing) and /volume-calculator/ (generic) → linked, not matched.
- SERP: allpondsolutions, webbsonline, homedit, omnicalculator, angi, miniwebtool, thinkfish, thepondguy, aquascape, totalcalchub
- Facts: liner = L + 2·depth + 2·overlap (common; Aquascape omits overlap → noted); volume × 7.48 gal/ft³; 10×8×3 with 2 ft overlap → 20×18 ft (source example); box method for irregular.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Volume rectangle / round / oval | omni, miniwebtool | built |
| Gallons and liters | most | built |
| Liner size with overlap | all | built |
| Average vs max depth | — | extra |
| Pump size from turnover | some | built |
| Liner cost | homedit | built |
| Feet / meters | allpondsolutions | built (converts values) |
| Fish stocking rules | some | skip: no authoritative figure |

| Building tips (liner + underlay, preformed) | omni | built |

## Test cases
| Input | Expected |
|---|---|
| 10×8×3 ft, 2 ft overlap | 1,795 gal, liner 20 × 18 ft, pump 898 gal/h |
| round 10 ft, 2 ft | 1,175 gal |
| 3×2×0.8 m, 0.5 m | 4,800 L, liner 5.6 × 4.6 m |
