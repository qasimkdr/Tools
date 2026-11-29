/**
 * Wheel offset and backspacing. Pure functions. Width is the nominal (bead-seat) width in inches; the overall width adds
 * about 1 inch for the two 0.5-inch flanges. Offset (ET) in mm, backspacing / front spacing in inches.
 *   backspacing = (width + 1) / 2 + offset / 25.4      front spacing = (width + 1) − backspacing
 */
export const MM_PER_IN = 25.4;
export const overallWidth = (w: number) => w + 1;
export const backspacing = (w: number, etMm: number) => overallWidth(w) / 2 + etMm / MM_PER_IN;
export const frontspacing = (w: number, etMm: number) => overallWidth(w) - backspacing(w, etMm);
export const offsetFromBackspacing = (w: number, bsIn: number) => (bsIn - overallWidth(w) / 2) * MM_PER_IN;
/** Compare a new wheel with the current one. spacer (mm) pushes the wheel out. Positive values = moves outward / inward. */
export function compare(cur: { w: number; et: number }, next: { w: number; et: number; spacer?: number }) {
  const sp = next.spacer ?? 0, etEff = next.et - sp;
  const inner = (backspacing(next.w, etEff) - backspacing(cur.w, cur.et)) * MM_PER_IN; // + = closer to suspension
  const outer = (frontspacing(next.w, etEff) - frontspacing(cur.w, cur.et)) * MM_PER_IN; // + = more poke toward fender
  return { inner, outer, etEff, center: (outer - inner) / 2 };
}
