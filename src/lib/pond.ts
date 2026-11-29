/**
 * Pond volume and liner size. Pure functions; feet in, US gallons out.
 * Volume: rectangle L × W × D, round π/4 × D² × depth, oval π/4 × L × W × D; × 7.48052 gal/ft³ (1 ft³ = 7.48052 US gal).
 * Liner: length = L + 2 × max depth + 2 × overlap; width = W + 2 × max depth + 2 × overlap.
 */
export const GAL_PER_FT3 = 7.48051945, L_PER_GAL = 3.785411784;
export type Shape = "rect" | "round" | "oval";
export function pondVolume(shape: Shape, l: number, w: number, avgDepth: number) {
  const ft3 = shape === "rect" ? l * w * avgDepth : shape === "round" ? (Math.PI / 4) * l * l * avgDepth : (Math.PI / 4) * l * w * avgDepth;
  return { ft3, gal: ft3 * GAL_PER_FT3, liters: ft3 * GAL_PER_FT3 * L_PER_GAL };
}
export function liner(l: number, w: number, maxDepth: number, overlap: number) {
  const L = l + 2 * maxDepth + 2 * overlap, W = w + 2 * maxDepth + 2 * overlap;
  return { L, W, area: L * W, Lround: Math.ceil(L - 1e-9), Wround: Math.ceil(W - 1e-9) };
}
/** Pump size to turn the volume over once in `hours` (gallons per hour). */
export const pumpGph = (gal: number, hours: number) => gal / hours;
