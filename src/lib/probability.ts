/** Probability of two events and repeated trials. Pure functions. Probabilities as decimals 0–1. */
export type Rel = "indep" | "exclusive" | "joint" | "cond";
export function twoEvents(a: number, b: number, rel: Rel, extra = 0) {
  const both = rel === "indep" ? a * b : rel === "exclusive" ? 0 : rel === "joint" ? extra : extra * a; // extra = P(A∩B) or P(B|A)
  const union = a + b - both;
  return {
    both, union, notA: 1 - a, notB: 1 - b, neither: 1 - union, exactlyOne: union - both,
    aGivenB: b > 0 ? both / b : NaN, bGivenA: a > 0 ? both / a : NaN,
    valid: both >= -1e-12 && both <= Math.min(a, b) + 1e-12 && union <= 1 + 1e-12,
  };
}
export const atLeastOnce = (p: number, n: number) => 1 - Math.pow(1 - p, n);
export const allOf = (p: number, n: number) => Math.pow(p, n);
export const noneOf = (p: number, n: number) => Math.pow(1 - p, n);
/** Odds in favour "w : l" ↔ probability. */
export const oddsFor = (p: number) => (p < 1 ? p / (1 - p) : Infinity);
export const probFromOdds = (w: number, l: number) => w / (w + l);
