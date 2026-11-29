# Research: VAT Calculator  (`/vat-calculator/`)

- Primary keyword: vat calculator (vol 1300, KD 12) · 2026-11-29
- Overlap: no live VAT/sales-tax tool (NJ tax tool is scheduled, US income/sales) → not matched.
- SERP: wise, zoho, sage, informi, simplybusiness, clearbooks, calculator.net, anna.money, omnicalculator, freshbooks
- Crawled: calculator.net 17/30; others unreachable (snippets: add/remove, any-two-values, UK 20/5, worldwide rates, rounding notes).
- Rates verified via several 2026 rate tables + GOV.UK (UK 20/5/0). Only countries where sources agree are listed.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Add VAT / remove VAT | all | built |
| Any rate | all | built |
| Country rate presets | worldwide apps, calc VAT | built (7 countries, reduced rates as chips) |
| Find rate from two values | calculator.net | built |
| Currency symbol | some | built |
| Multiple invoice lines | invoicing tools (freshbooks, zoho) | built |
| Rounding note | vatulator | built (FAQ) |
| What is VAT section | calculator.net | built |
| Simplified VAT chain example | calculator.net | built (maker → shop → customer table) |
| Extras | — | "don't take 20% off" warning with the wrong figure, VAT share of gross, quick reference table, steps |

## Test cases
| Input | Expected |
|---|---|
| £100 + 20% | £120.00 |
| £100 incl. 20% | £83.33 net, £16.67 VAT |
| net 80, gross 96 | 20% |
| 2×50 + 1×30 at 20% | £156.00 |
| €250 at 19% | €297.50 |
