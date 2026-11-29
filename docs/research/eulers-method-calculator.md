# Research: Euler's Method Calculator  (`/eulers-method-calculator/`)

- Primary keyword: euler's method calculator (vol 1000, KD 11) · 2026-11-29
- SERP: firgelliauto, euler-method.github.io, emathhelp, geogebra, planetcalc, MIT OCW, Brown, brilliant, Lamar (Paul's notes), calculators.sg
- Crawled: all unreachable → snippets: emathhelp (steps; Heun and modified Euler), planetcalc, firgelli (backward/modified/comparison/error analysis/systems), TI (step-size accuracy).
- Method: Lamar / MIT OCW. Example y' = x + y, y(0)=1, h = 0.1 → 3.187485 (textbook value), exact 2e − 2 = 3.436564.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| f(x, y), x0, y0, h, end x or steps | all | built |
| Step-by-step | emathhelp | built |
| Table of values | most | built (+ CSV) |
| Graph | geogebra, firgelli | built (+ exact curve) |
| Improved / modified Euler (Heun) | emathhelp, firgelli | built |
| Comparison & error analysis | firgelli | built (RK4 comparison, exact solution error) |
| Backward (implicit) Euler | firgelli | skip: needs a nonlinear solver per step; rarely in homework at this level |
| Systems of ODEs | firgelli | skip: different input model; FAQ explains |

## Test cases
| Input | Expected |
|---|---|
| y' = x + y, (0, 1), h 0.1 → x = 1 | Euler 3.187485, Heun 3.428162, RK4 3.436559 |
| exact 2e^x − x − 1 | 3.436564, error 0.249079 |
