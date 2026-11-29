/**
 * Plate rolling (rolled cylinders and arcs). Pure functions.
 * Blank (stretch-out) length is measured on the neutral axis: L = π × (ID + 2·K·t) = π × (OD − 2·(1−K)·t),
 * with K = 0.5 (mid-thickness) the usual value for rolling → L = π × (ID + t) = π × (OD − t) = π × mean diameter.
 */
export type DiaRef = "id" | "od" | "mean";
/** Neutral-axis diameter from a diameter measured to the inside, outside or centerline. */
export function neutralDia(d: number, ref: DiaRef, t: number, k = 0.5) {
  return ref === "id" ? d + 2 * k * t : ref === "od" ? d - 2 * (1 - k) * t : d;
}
export const blankLength = (neutralD: number, angleDeg = 360) => Math.PI * neutralD * (angleDeg / 360);
/** Diameter (on the neutral axis) a given plate length rolls to, for a full circle or an arc. */
export const diaFromLength = (len: number, angleDeg = 360) => len / (Math.PI * (angleDeg / 360));
/** Densities in g/cm³. */
export const MATERIALS = {
  steel: { label: "Carbon steel (7.85 g/cm³)", rho: 7.85 },
  stainless: { label: "Stainless steel 304 (8.00 g/cm³)", rho: 8.0 },
  aluminum: { label: "Aluminum 6061 (2.70 g/cm³)", rho: 2.7 },
} as const;
export type MaterialId = keyof typeof MATERIALS;
/** Mass in kg of a flat plate length × width × thickness given in mm. */
export const plateMassKg = (lenMm: number, widthMm: number, tMm: number, rho: number) => (lenMm * widthMm * tMm / 1000) * rho / 1000;
export const LB_PER_KG = 2.2046226218;
