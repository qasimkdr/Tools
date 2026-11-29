# Research: Bra Size Calculator  (`/bra-size-calculator/`)

- Primary keyword: bra size calculator (cluster 6600, KD 31) · 2026-11-29
- SERP: calculator.net, thirdlove, skims, whowhatwear, scarymommy, stylecraze, omnicalculator, miniwebtool, barenecessities, herroom
- Crawled: calculator.net 18/30, omni (JS). Snippets: calculator.net (measure to ¼ in, size conversion by country), omni (US/UK/EU), miniwebtool (no +4), herroom (tape limits).
- Method verified by search: modern US/UK method = band from underbust rounded to even inch, 1 cup letter per inch (tailorsizeguide, us-calculator, Wikipedia). EU via standard conversion (US/UK 34B = EU 75B). EN 13402 measuring rule (A = 12–14 cm bust−underbust) was checked but NOT used: it conflicts with the US/UK method (32/36 in → EU 80AA), which would mislead.
- Traditional "+4 inches" method: not confirmed by sources → only mentioned in FAQ as an older method.

## Feature matrix
| Feature | Who has it | Ours |
|---|---|---|
| Underbust + bust → size | all | built |
| Inches / cm | calculator.net, omni | built (converts values) |
| US / UK / EU sizes | omni, calculator.net | built |
| Size conversion between countries | calculator.net | built (converter) |
| Sister sizes | omni FAQ | built (stat + table) |
| Cup chart | many | built |
| Measuring + fit tips | herroom, barenecessities | built |
| FR / AU / JP sizes | calculator.net | skip: conversion tables not verified here |
| Bust shape quizzes, brand recommendations | thirdlove, skims | skip: brand-specific / marketing |

| Wrong-fit signs | omni | built (tips + FAQ) |
| Bras for special tasks | omni | skip: product advice |

## Test cases
| Input | Expected |
|---|---|
| 32 / 36 in | 32D, UK 32D, EU 70D, sisters 30DD & 34C |
| 33 / 38 in | 34D |
| 76 / 89 cm | 30DD, EU 65E |
| UK 34 FF (idx 6) | EU 75F |
