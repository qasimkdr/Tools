/**
 * Roth IRA, tax year 2026 (IRS news release, Nov 13 2025; reduced-limit worksheet from Publication 590-A). Pure functions.
 * Limit $7,500, plus $1,100 catch-up at age 50+, never more than taxable compensation.
 * MAGI phase-out: single/HOH/MFS-lived-apart $153,000–$168,000; MFJ/QSS $242,000–$252,000; MFS lived with spouse $0–$10,000.
 */
export type RothStatus = "single" | "mfj" | "mfs";
export const LIMIT_2026 = 7500, CATCHUP_2026 = 1100;
export const PHASE_2026: Record<RothStatus, [number, number]> = { single: [153000, 168000], mfj: [242000, 252000], mfs: [0, 10000] };

/** Worksheet 2-2: reduce proportionally, round up to the next $10, minimum $200 if not zero. */
export function rothLimit(status: RothStatus, magi: number, age50: boolean, comp: number, otherIra = 0) {
  const base = Math.min((age50 ? LIMIT_2026 + CATCHUP_2026 : LIMIT_2026), Math.max(0, comp));
  const [lo, hi] = PHASE_2026[status];
  const frac = Math.min(1, Math.max(0, (magi - lo) / (hi - lo)));
  let reduced = base;
  if (magi > lo) {
    if (frac >= 1) reduced = 0;
    else { reduced = Math.ceil((base - frac * base) / 10) * 10; if (reduced > 0 && reduced < 200) reduced = 200; }
  }
  const limit = Math.max(0, Math.min(reduced, base - Math.max(0, otherIra)));
  return { base, frac, reduced, limit, phase: [lo, hi] as [number, number], status: magi <= lo ? "full" : frac >= 1 ? "none" : "partial" };
}

export type Year = { age: number; contrib: number; balance: number; contribTotal: number; taxable: number };
/** Year-by-year growth: contributions at the start of each year, annual compounding. Optional taxable comparison (returns taxed each year). */
export function project(start: number, annual: number, rate: number, years: number, startAge: number, taxRate = 0, raise = 0) {
  const rows: Year[] = []; let bal = start, tax = start, tot = start, c = annual;
  for (let y = 1; y <= years; y++) {
    bal = (bal + c) * (1 + rate); tax = (tax + c) * (1 + rate * (1 - taxRate)); tot += c;
    rows.push({ age: startAge + y, contrib: c, balance: bal, contribTotal: tot, taxable: tax });
    c = c * (1 + raise);
  }
  return rows;
}
