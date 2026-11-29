/** Regular octagon from any one measurement. Pure functions. s = side. */
export const K = {
  area: 2 * (1 + Math.SQRT2), // A = 2(1+√2)s²
  apothem: (1 + Math.SQRT2) / 2, // r
  circumradius: 1 / (2 * Math.sin(Math.PI / 8)), // R
  perimeter: 8,
  flats: 1 + Math.SQRT2, // width across flats = medium diagonal = 2r
  corners: 1 / Math.sin(Math.PI / 8), // width across corners = long diagonal = 2R
  short: Math.sqrt(2 + Math.SQRT2), // short diagonal
};
export type Given = "side" | "area" | "perimeter" | "apothem" | "circumradius" | "flats" | "corners" | "short";
export function sideFrom(g: Given, v: number) {
  if (g === "area") return Math.sqrt(v / K.area);
  if (g === "side") return v;
  return v / K[g];
}
export function octagon(s: number) {
  return { side: s, area: K.area * s * s, perimeter: 8 * s, apothem: K.apothem * s, circumradius: K.circumradius * s, flats: K.flats * s, corners: K.corners * s, short: K.short * s, cornerCut: s / Math.SQRT2 };
}
