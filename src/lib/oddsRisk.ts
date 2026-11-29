/**
 * 2 × 2 table measures. Pure functions.
 *            outcome+  outcome−
 * exposed       a         b
 * unexposed     c         d
 * OR = ad/bc, SE(ln OR) = √(1/a+1/b+1/c+1/d). RR = [a/(a+b)]/[c/(c+d)], SE(ln RR) = √(1/a − 1/(a+b) + 1/c − 1/(c+d)).
 * 95% CI = exp(ln ± z·SE). If any cell is 0, 0.5 is added to every cell (Haldane–Anscombe correction).
 */
export const Z = { 90: 1.6448536, 95: 1.959964, 99: 2.5758293 } as const;
export function measures(a0: number, b0: number, c0: number, d0: number, conf: keyof typeof Z = 95) {
  const corrected = [a0, b0, c0, d0].some((x) => x === 0);
  const [a, b, c, d] = corrected ? [a0 + 0.5, b0 + 0.5, c0 + 0.5, d0 + 0.5] : [a0, b0, c0, d0];
  const z = Z[conf];
  const or = (a * d) / (b * c), seOr = Math.sqrt(1 / a + 1 / b + 1 / c + 1 / d);
  const r1 = a / (a + b), r0 = c / (c + d);
  const rr = r1 / r0, seRr = Math.sqrt(1 / a - 1 / (a + b) + 1 / c - 1 / (c + d));
  const ard = r1 - r0, seArd = Math.sqrt((r1 * (1 - r1)) / (a + b) + (r0 * (1 - r0)) / (c + d));
  const ci = (est: number, se: number) => [Math.exp(Math.log(est) - z * se), Math.exp(Math.log(est) + z * se)] as const;
  return {
    corrected, or, orCi: ci(or, seOr), rr, rrCi: ci(rr, seRr), r1, r0, ard, ardCi: [ard - z * seArd, ard + z * seArd] as const,
    nnt: ard !== 0 ? 1 / Math.abs(ard) : Infinity, rrr: 1 - rr, odds1: a / b, odds0: c / d,
    zOr: Math.log(or) / seOr, zRr: Math.log(rr) / seRr,
  };
}
/** Two-sided p-value from a z statistic (normal approximation). */
export function pTwoSided(z: number) {
  const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return 1 - erf;
}
