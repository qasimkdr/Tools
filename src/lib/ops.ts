/**
 * On-base plus slugging. Pure functions.
 * AVG = H ÷ AB · OBP = (H + BB + HBP) ÷ (AB + BB + HBP + SF) · TB = 1B + 2·2B + 3·3B + 4·HR · SLG = TB ÷ AB
 * OPS = OBP + SLG · OPS+ = 100 × (OBP ÷ lgOBP + SLG ÷ lgSLG − 1) (no park adjustment here)
 */
export type Line = { ab: number; h: number; d2: number; d3: number; hr: number; bb: number; hbp: number; sf: number };
export function ops(l: Line) {
  const singles = l.h - l.d2 - l.d3 - l.hr;
  const tb = singles + 2 * l.d2 + 3 * l.d3 + 4 * l.hr;
  const avg = l.ab > 0 ? l.h / l.ab : NaN;
  const obpDen = l.ab + l.bb + l.hbp + l.sf;
  const obp = obpDen > 0 ? (l.h + l.bb + l.hbp) / obpDen : NaN;
  const slg = l.ab > 0 ? tb / l.ab : NaN;
  return { singles, tb, avg, obp, slg, ops: obp + slg, iso: slg - avg, pa: obpDen };
}
export const opsPlus = (obp: number, slg: number, lgObp: number, lgSlg: number) => 100 * (obp / lgObp + slg / lgSlg - 1);
/** Bill James's OPS categories ("The 96 Families of Hitters"), as listed on Wikipedia. */
export const SCALE = [
  { min: 0.9, label: "Great" }, { min: 0.8334, label: "Very good" }, { min: 0.7667, label: "Above average" }, { min: 0.7, label: "Average" },
  { min: 0.6334, label: "Below average" }, { min: 0.5667, label: "Poor" }, { min: -Infinity, label: "Very poor" },
] as const;
export const grade = (x: number) => SCALE.find((s) => x >= s.min)!.label;
/** Baseball-style three-decimal display without the leading zero (.333). */
export const fmt3 = (x: number) => (Number.isFinite(x) ? (x >= 1 ? x.toFixed(3) : x.toFixed(3).replace(/^0/, "")) : "–");
