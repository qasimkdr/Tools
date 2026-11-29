/** Siding take-off. Pure functions. 1 square = 100 sq ft. Gable (triangle) = base × height ÷ 2. */
export type Wall = { w: number; h: number; gable: number }; // gable = peak height above wall (0 for none)
export function sidingArea(walls: Wall[], openings: number) {
  const wallArea = walls.reduce((a, x) => a + x.w * x.h, 0);
  const gableArea = walls.reduce((a, x) => a + (x.gable > 0 ? (x.w * x.gable) / 2 : 0), 0);
  const net = Math.max(0, wallArea + gableArea - openings);
  return { wallArea, gableArea, net };
}
export function order(net: number, wastePct: number) {
  const withWaste = net * (1 + wastePct / 100);
  return { withWaste, squares: withWaste / 100, squaresRounded: Math.ceil(withWaste / 100 - 1e-9) };
}
/** Pieces of lap siding: area ÷ (exposure × length). */
export const pieces = (areaSqft: number, exposureIn: number, lengthFt: number) => (exposureIn > 0 && lengthFt > 0 ? Math.ceil(areaSqft / ((exposureIn / 12) * lengthFt) - 1e-9) : NaN);
