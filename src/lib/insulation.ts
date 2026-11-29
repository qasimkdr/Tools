/**
 * Blown-in (loose-fill) attic insulation. Pure functions.
 * Depth needed = (target R − existing R) ÷ R per inch. Volume = area × depth. Bags = area ÷ coverage per bag at that R.
 * Typical R per inch (installed, settled): loose-fill fiberglass ≈ 2.5, cellulose ≈ 3.7, rock wool ≈ 2.8 (product labels govern).
 */
export const MATERIALS = {
  fiberglass: { label: "Loose-fill fiberglass", rPerIn: 2.5 },
  cellulose: { label: "Loose-fill cellulose", rPerIn: 3.7 },
  rockwool: { label: "Loose-fill rock (mineral) wool", rPerIn: 2.8 },
} as const;
export type Mat = keyof typeof MATERIALS;
export function blowIn(areaSqft: number, targetR: number, existingR: number, rPerIn: number) {
  const addR = Math.max(0, targetR - existingR);
  const depthIn = addR / rPerIn;
  const cuft = areaSqft * (depthIn / 12);
  return { addR, depthIn, cuft, cuyd: cuft / 27, totalDepth: depthIn };
}
export const bags = (areaSqft: number, coveragePerBag: number) => (coveragePerBag > 0 ? Math.ceil(areaSqft / coveragePerBag - 1e-9) : NaN);
