# Research: Mileage Calculator  (`/mileage-calculator/`)

- Primary keyword: mileage calculator (vol 27,100, KD 42); intent = IRS mileage reimbursement/deduction ("mileage calculator 2026") · 2026-11-29
- Overlap: none live (steps-to-miles is walking). Driving distance between addresses needs routing APIs → skipped.
- SERP: brex, zoho, aspireapp, shoeboxed, everlance, fylehq, landlordstudio, codeitbro (all blocked) → features from extended WebSearch (taxfocal, timeclock44, mileagepilot, mileageratecalculator, genvalo, calcinstant, officeseries).
- Facts (irs.gov via curl, page reviewed 28-Jul-2026): 2026 Jan–Jun 72.5/14/20.5¢, Jul–Dec 76/14/23.5¢ (IR-2025-128, IR-2026-29), full history 2019–2025; Topic 510 (commuting, parking/tolls).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Miles × IRS rate | all | built |
| Business / medical / charity | most | built (+ military moving) |
| Custom employer rate | several | built |
| Round trip | several | built |
| Number of trips multiplier | several | built |
| Rate picked by trip date (split 2026) | mileagepilot, mileageratecalculator | built (trip log mode) |
| Historical rates | some (back to 2011/2000) | built 2019–2026 table + selector |
| Multiple trips log | some | built (+ CSV download) |
| Odometer start/end | none found | extra |
| Tolls and parking | few | extra |
| Fuel cost vs reimbursement (mpg × price) | few | extra |
| Google Maps distance between addresses | some | skip: needs routing/geocoding API (paid/blocked) |
| State-by-state rates | brex | skip: no single verifiable source for every state/employer; custom rate covers it |
| UK HMRC rates | ukcalculator | skip: different market; US-focused page |

## Test cases
| Input | Expected |
|---|---|
| 25 mi one way, round trip, 10 trips, business 2026 H2 | 500 mi, $380.00 |
| log: 2026-06-15 40 RT business; 2026-07-20 40 RT business; 2026-08-03 12 medical | $58.00 + $60.80 + $2.82 = $121.62 |
| odometer 12,000 → 12,150, 1 trip, business 72.5¢ | 150 mi, $108.75 |
