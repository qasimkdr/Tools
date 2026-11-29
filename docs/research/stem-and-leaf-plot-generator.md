# Research: Stem and Leaf Plot Generator  (`/stem-and-leaf-plot-generator/`)

- Primary keyword: stem and leaf plot generator (vol 1000, KD 13) · 2026-11-29
- Overlap: /five-number-summary-calculator/ (quartiles/box plot) is a different output → linked.
- SERP: geogebra, omnicalculator, calculatorsoup, wolfram, rosettacode, OER, mathworks, statskingdom, PSU STAT 414, wikipedia
- Crawled: calculatorsoup 18/30, omni (thin, JS). Snippets: omni (integers incl. negatives, max 50 values), calculatorsoup (split stems, descriptive stats, up to 2500 values), statskingdom (Tukey outlier exclusion), wolfram (side-by-side).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Plot from pasted data | all | built |
| Negative numbers | omni, calculatorsoup | built (−0 stem) |
| Decimals / leaf unit | calculatorsoup (leaves_len) | built (auto or 0.01–100) |
| Split stems | calculatorsoup | built (2 or 5) |
| Descriptive statistics | calculatorsoup | built (n, min/max, median, mean, mode, range, Q1/Q3) |
| Outlier exclusion (Tukey) | statskingdom | built |
| Back-to-back | wolfram | built |
| Key | most | built |
| Sum / size stats | calculatorsoup | built (sum, count) |
| Extras | — | copy as text, sorted data, worked example, leaf-unit guide |

## Test cases
| Input | Expected |
|---|---|
| 12…51 (13 values) | 5 stems, 2|1 4 4 8, median 31, key 1|2 = 12 |
| 1.2, 1.5, 2.3, 3.8 | leaf unit 0.1 |
| −12, −5, 3, 14 | −1, −0, 0, 1 stems |
| split 2 | 9 stems |
