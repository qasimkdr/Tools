# Research: Matrix Multiplication Calculator  (`/matrix-calculator/`)

- Primary keyword: matrix multiplication calculator (cluster 4400, KD 27; incl. "8x8 calculator", "matrix math calculator") · 2026-11-29
- Overlap: live /matrix-inverse-calculator/ covers inverse + determinant only; this tool covers multiplication and other arithmetic (different intent) and links to it. Inverse/determinant deliberately not duplicated here.
- SERP: planetcalc, omnicalculator, cuemath, miniwebtool, transum, emathhelp, mathcracker, mathcheck, onlinemschool, gauravtiwari
- Crawled: all unreachable → snippets: emathhelp (steps, up to 10×10), cuemath (2×2/3×3), mathcracker (steps, compatibility rule), drpraveendra (up to 10×10), gauravtiwari (other operations up to 6×6).

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Multiply with steps | emathhelp, mathcracker | built (every entry's row·column working) |
| Size selection | all | built (1–8 per side) |
| Compatibility check | mathcracker | built (clear error) |
| Add / subtract / scalar / transpose / power | gauravtiwari | built |
| Fractions and decimals | — | built (exact) |
| Up to 10×10 | emathhelp | partly: 8×8 (keyword "8x8"); larger grids are unusable on phones |
| Inverse / determinant | some | skip here: live /matrix-inverse-calculator/ (no duplicate) |
| Extras | — | swap A/B, use result as A, AB vs BA explanation, properties list |

## Test cases
| Input | Expected |
|---|---|
| [[1,2],[3,4]] × [[5,6],[7,8]] | [[19,22],[43,50]] |
| A 2×2 × B 1×3 | compatibility error |
| A³ | [[37,54],[81,118]] |
| transpose 2×3 | 3×2 |
| ½·A | contains 3/2 |
