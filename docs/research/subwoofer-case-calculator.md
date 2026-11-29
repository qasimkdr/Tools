# Research: Subwoofer Box Calculator  (`/subwoofer-case-calculator/`)

- Primary keyword: subwoofer case calculator (vol 1300, KD 13) · 2026-11-29
- SERP: mtx, cmuse (×2), omnicalculator speaker-box, ajdesigner, vcalc, audiointensity, americanbassusa, the12volt, carscounsel
- Crawled: all 5 unreachable → features from extended WebSearch (audiointensity, eliteautogear, cmuse, boomspeaker, americanbass, sparkedbuilds, boaraudio, kicker).
- Formulas verified by search: Helmholtz port length (metric 23562.5 form ⇔ derived c²A/(4π²Fb²V)), end correction 0.732 (one
  flanged) / 0.85 (both); sealed Vb = Vas/((Qtc/Qts)²−1); Keele vented fits; ~17 m/s port-speed guideline (cmuse, boomspeaker).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Box volume from dimensions, wall thickness | MTX, carscounsel, audiointensity | built |
| Driver/bracing displacement → net volume | audiointensity | built (× number of subs) |
| Sealed vs ported | ajdesigner, carscounsel | built |
| Port length for tuning, round and slot | kicker, ajdesigner, boomspeaker | built (+ port count, flange choice) |
| Port volume subtracted (iterated) | some | built |
| Port velocity / chuffing check | cmuse, boomspeaker, americanbass | built (Sd, Xmax → m/s, 17 m/s flag) |
| Wedge box | audiointensity, eliteautogear, cmuse | built (top/bottom depth) |
| Cut list / board sizes | omni speaker-box | built (rectangular) |
| T/S box sizing (sealed Qtc, ported Keele) | ajdesigner, audiointensity | built (+ Qtc of your own sealed box) |
| Response curves, group delay | boaraudio, sparkedbuilds | skip: needs a full simulation; out of scope for a calculator page |
| Port velocity from amp power | nearfieldtools | skip: needs full T/S model |
| Extras | — | imperial/metric toggle converting values, step-by-step, sealed vs ported table, EBP rule of thumb |

## Test cases
| Input | Expected |
|---|---|
| 32×15×15 in, 0.75 in, 0.1 ft³ sub, 4 in port, 34 Hz | gross 3.22 ft³, port 6.5 in, net 3.07 ft³ |
| 2×13.5 in slot | 17.7 in |
| wedge bottom 15 / top 10 | 2.62 ft³ gross |
| Sd 500 cm², Xmax 12 mm | 15.8 m/s |
| Vas 50 L, Qts 0.4, Fs 30 | ported 54.1 L @ 28.7 Hz; sealed 0.707 → 34.1 L; 40 L box → Qtc 0.6 |
