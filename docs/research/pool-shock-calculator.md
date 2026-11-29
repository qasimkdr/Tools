# Research: Pool Shock Calculator  (`/pool-shock-calculator/`)

- Primary keyword: pool shock calculator (vol 1300, KD 11) · 2026-11-29
- Overlap: /pool-salt-calculator/ is a different chemical and intent (salt for chlorine generators) → not a match.
- SERP: omnicalculator, angi, aiper, thepoolnerd, poolresearch, lathampool, everycalculators, best-calculators, swimuniversity, sourcetable
- Crawled: omnicalculator 18/25 (JS); others unreachable → extended WebSearch on competitor features.
- Facts verified: 1 ppm in 10,000 gal = 37.85 g available chlorine (math; matches IDPH "2 oz cal-hypo per ppm per 10,000 gal"
  and calculators' 10–10.7 fl oz of 12.5% liquid). Breakpoint = 10 × combined chlorine. CDC diarrheal incident:
  20 ppm/28 h, 30/18 h, 40/8.5 h, CYA ≤ 15 ppm (CDC fecal-incident PDF + MMWR 2016). Side effects by stoichiometry:
  cal-hypo +0.706 ppm CaCO3 hardness per ppm FC; dichlor +0.91 ppm CYA per ppm FC.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Pool volume input + shape volume calculator | omni, thepoolnerd | built (known / rect / round / oval) |
| Current FC and target | most | built |
| Breakpoint from TC/FC | omni, thepoolnerd | built |
| CYA input | some | built (note + CDC ≤15 ppm check) |
| Products: cal-hypo, dichlor, liquid, bleach | omni, angi | built (7 products + custom strength) |
| Units oz/lb/gal/L | most | built |
| Never-mix safety warning | one tool | built |
| Shock frequency / timing | angi, lathampool | built (FAQ: evening, after parties) |
| FAQ topics: green pool, cloudy after shock, not working, two shocks, swim wait | omni | built (troubleshooting section + FAQ) |
| SLAM / CYA-based FC targets (TFP) | some | skip: community rule, not a primary source |
| Non-chlorine shock (MPS) dose | some | skip quantity (label-specific); explained |
| Tips section | omni | built (troubleshooting tips) |
| Extras | — | CDC hyperchlorination mode, dose table for every product, calcium/CYA side effects, step-by-step |

## Test cases
| Input | Expected |
|---|---|
| 15,000 gal, FC 1→10, cal-hypo 65% | 786 g = 1.73 lb |
| same, liquid 12.5% | 4,088 mL = 1.08 gal |
| 32×16×4.5 ft, FC 2, TC 3 (breakpoint) | 17,235 gal, +10 ppm, 2.21 lb |
| dichlor, +9 ppm | +8.2 ppm CYA |
| CDC 20 ppm from 0 | 3.85 lb cal-hypo |
