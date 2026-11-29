# Research: K/D Ratio Calculator  (`/kd-calculator/`)

- Primary keyword: kd calculator (vol 1600, KD 13) · 2026-11-29. Intent: gaming kill/death ratio (SERP); chemistry Kd is minor → not built.
- Overlap: /ratio-calculator/ is general ratios; K/D has distinct gaming features → not a match.
- SERP: calculator.academy, totalcalchub, miniwebtool, omnicalculator, best-calculators, techedvocate, mathcheck, everycalculators (×2), teamzlab
- Crawled: all unreachable → features from extended WebSearch (miniwebtool, axiscalc, bitumencalcul, sumsq, infinitycalculator, jscalc).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| K/D, KDA with assists | all | built (+ half-assist KDA variant) |
| Zero-deaths handling | R6 tool, others | built |
| Kills needed for target K/D | most | built (+ table for 0.5–5) |
| Matches needed at per-match pace | axiscalc, bitumencalcul | built |
| K/D projection chart | axiscalc | built (next 20 matches) |
| Win rate / W-L | miniwebtool | built |
| Per-match averages | axiscalc | built |
| Battle royale K/D | axiscalc | built (kills ÷ matches lost) |
| Multi-match log table | axiscalc | skip: totals already sum matches; adds bulk without new answers |
| Headshot % | none found | — |

## Test cases
| Input | Expected |
|---|---|
| 40 K, 20 D, 10 A | K/D 2.00, KDA 2.50, 10 kills to 2.5 |
| + 15/5 per match | 4 matches |
| 120 K, 50 matches, 5 wins | BR K/D 2.67 |
| 0 deaths | "40.00 (no deaths)" |
