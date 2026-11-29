/**
 * Defined-benefit pension estimate. Pure functions.
 * Annual pension = years of service × multiplier × final average salary, minus any early-retirement reduction.
 * Present value = Σ payment_t ÷ (1 + r)^t with payments growing by a COLA, paid at the start of each year.
 */
export const annualPension = (fas: number, years: number, multPct: number, reductionPct = 0) => years * (multPct / 100) * fas * (1 - Math.min(100, Math.max(0, reductionPct)) / 100);
export function payments(first: number, years: number, colaPct: number) {
  return Array.from({ length: Math.max(0, Math.round(years)) }, (_, t) => first * Math.pow(1 + colaPct / 100, t));
}
export const pv = (pay: number[], ratePct: number) => pay.reduce((a, p, t) => a + p / Math.pow(1 + ratePct / 100, t), 0);
/** Discount rate (%) that makes the payment stream worth `lump` today (bisection); NaN if none in −10%…50%. */
export function impliedRate(pay: number[], lump: number) {
  let lo = -10, hi = 50;
  const f = (r: number) => pv(pay, r) - lump;
  if (f(lo) * f(hi) > 0) return NaN;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; }
  return (lo + hi) / 2;
}
