# Research: RC Filter Calculator  (`/rc-filter-calculator/`)

- Primary keyword: rc filter calculator (vol 1000, KD 12) · 2026-11-29
- Overlap: /ohms-law-calculator/ is DC V/I/R → linked.
- SERP: omnicalculator (rc filter, cutoff), firgelli (×4), farnell, newark, rs-online, digikey
- Crawled: omni (JS). Snippets: fc = 1/(2πRC), same for HPF, −3 dB = 70.7%, 20 dB/decade, cascaded stages fc√(2^(1/n) − 1), solve for R or C (firgelli).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Cutoff from R, C | all | built |
| Solve R or C | firgelli, digikey | built |
| Low-pass / high-pass | all | built |
| Unit prefixes | all | built (Ω/kΩ/MΩ, pF–mF, Hz–MHz) |
| Time constant | omni | built (+ rise time, ω) |
| Gain/phase at a frequency | some | built |
| Bode plot | — | extra |
| Cascaded stages | firgelli | built (buffered identical stages) |
| RL / LC filters | omni FAQ | skip: different component; out of scope |

## Test cases
| Input | Expected |
|---|---|
| 1 kΩ, 1 µF | 159.2 Hz, τ 1 ms |
| 1 kHz, 10 kΩ → C | 15.92 nF |
| f = 10 fc | −20.04 dB |
| 2 stages | 102.4 Hz |
