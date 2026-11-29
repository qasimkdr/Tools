# Research: Rucking Calorie Calculator  (`/rucking-calorie-calculator/`)

- Primary keyword: rucking calorie calculator (vol 1600, KD 10) · Date researched: 2026-11-29
- Merged keywords kept: rucking calorie calculator · Dropped: none
- SERP (WebSearch, not Google rank): goruck.com, calculator.academy, goruck.eu, getfitcraft.com, military.com (Ask Stew article), tdeecalculator.it.com, shreddeddad.com, totalcalchub.com, everycalculators.com, coachway.io
- URL decision: single page. Intent = estimate calories for a loaded walk.
- Crawler: all 5 competitor pages unreachable from this environment (blocked hosts) → partial research from SERP snippets only; **none scored**.

## Method (verified)
Pandolf, Givoni & Goldman (1977), J Appl Physiol 43:577–581: M = 1.5W + 2.0(W+L)(L/W)² + η(W+L)(1.5V² + 0.35VG), watts.
Terrain factors 1.0 / 1.1 / 1.2 / 1.5 / 2.1 (road, dirt road, light brush, heavy brush, loose sand) confirmed by two
search results (Wikipedia table, ruckauthority). Other sand values seen on calculators (1.5, 2.0, 3.5) are non-standard → not used.
Known limits (search: Military Medicine 2018, DTIC): underpredicts by ~12–17% at moderate speeds and more with heavy loads; no
downhill term (Santee correction not verified → downhill not modeled, grade limited to 0–25%). kcal/h = W × 3600/4186.8.

## Feature matrix
| Feature | Who has it (SERP snippets) | Ours |
|---|---|---|
| Body weight, pack weight, speed inputs | all | built |
| Terrain selection | getfitcraft, calculator.academy, others | built (5 published factors) |
| Grade / incline | several | built (0–25%) |
| Duration | all | built, plus distance mode |
| Unit toggle lb/kg, mph/km/h | most | built (converts entered values) |
| Pandolf equation stated | getfitcraft, sport-calculator | built (formula + step-by-step) |
| Comparison with unloaded walking | bodyspec blog (vs walking/running) | built (unloaded kcal + extra % ) |
| Weather factor | one snippet | skip: no verified coefficient |
| Looney et al. 2024 LCDA equation | one calculator | skip: coefficients not verifiable from reachable sources |
| Extras nobody shows | — | kcal per mile/km, metabolic watts, pack × grade table, speed bar chart, accuracy caveats, terrain table, injury-safe progression FAQ |

## How we beat them
1. Full working of the three Pandolf terms with the user's numbers. 2. Pack-weight × grade table and speed chart.
3. Unloaded comparison so the pack's real effect is visible. 4. Honest limits (underprediction, no downhill). 5. Units toggle that converts values; shareable URL.

## Gap pass 2026-11-29 (owner: cover every competitor feature)
Extra research: extended WebSearch over more competitor calculators (blocked hosts' features read from search results).

| Feature | Who has it | Ours |
|---|---|---|
| Pace (min/mile) input | several (traincalc, getrucky, calculator-online) | built (overrides speed) |
| Elevation gain/loss | one tool | built: elevation gain → average grade (distance mode); loss skipped (no verified downhill term) |
| Terrain list incl. gravel/grass/snow | traincalc, others | partly: only the 5 published Pandolf factors; gravel/grass/snow multipliers seen are non-standard → skipped |
| Age, sex, heart rate inputs | some | skip: the Pandolf equation doesn't use them; HR/MET methods need unverified coefficients |
| MET / HR comparison | one tool | skip: Compendium MET values not reachable/verifiable |
| Break time, hydration estimate | some | skip: no primary source for hydration figures; break time = shorter duration |
| Weekly totals | — | extra: rucks per week → weekly kcal, extra vs walking, distance |

## Test cases (hand-verified with tsx)
| Input | Expected |
|---|---|
| 180 lb, 30 lb, 3 mph, 0%, road, 60 min | 384.75 W → 331 kcal; unloaded 295; +36 (12%) |
| same, 6% grade | 653.02 W → 561 kcal |
| same, sand (η 2.1) | 667.4 W → 574 kcal |
| 80 kg, 20 kg, 3 mph | 402.29 W → 346 kcal/h |
