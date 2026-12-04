# Research: Draw Length Calculator  (`/draw-length-calculator/`)

- Primary keyword: draw length calculator (vol 1,000, KD 14) · 2026-11-29
- Overlap: /arrow-speed-calculator/ (speed, not fit) → linked.
- SERP: omnicalculator (crawled, JS), outdoorlife, instructables, bowhuntamerica, sportsmans, n1outdoors, totalcalchub, everycalculators (mostly blocked) → extended WebSearch (archeryhunting, attitudearchery, bowbuilds, arrow-calculator, archerycalculators, uscalculators, calculover, ganak, archerysupplier).
- Facts: wingspan ÷ 2.5 (Archery360, Omni example 70 → 28); height ÷ 2.5 rougher; (wingspan − 15) ÷ 2 variant (Sportsman's); AMO = string-to-pivot + 1.75 in (Outdoor Life); arrows 1–2 in longer than draw (Archery360 / Lancaster: compound defined, traditional longer).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Wingspan ÷ 2.5 | all | built |
| Height method | uscalculators, others | built (+ compare with wingspan) |
| (Wingspan − 15) ÷ 2 | sportsmans | built |
| Measured / AMO method (+1.75) | arrow-calculator, outdoorlife | built |
| Inches / cm | several | built (converts entered values) |
| Bow type (compound / recurve / longbow) | ganak | built |
| Arrow length | bowbuilds, arrow-calculator | built (+1 compound, +2 traditional) |
| Draw length chart | sportsmans, archerycalculators | built (wingspan table with arrows) |
| Rounding to ½ in | arrow-calculator (AMO rounding) | built |
| Draw weight recommendation | some | skip: published charts disagree; no authoritative source |
| Recurve bow length (AMO) chart | arrow-calculator | skip: rules of thumb vary between makers |
| How to measure wingspan; full-draw check | outdoorlife, omni | built (content) |

## Test cases
| Input | Expected |
|---|---|
| wingspan 70 in, compound | 28″, arrow 29″, alt 27.5″ |
| wingspan 180 cm | 70.9 in → 28.35 → 28.5″ (72.4 cm) |
| height 72 in | 28.8 → 29″ |
| measured 26.25 in | 28″ |
