/**
 * Pool chlorine shock dosing. Pure functions.
 * 1 ppm = 1 mg/L. 1 US gal = 3.785411784 L, so 1 ppm in 10,000 gal = 37.85 g of available chlorine.
 * Solids: available-chlorine % by weight. Liquids: "trade %" = grams of available chlorine per 100 mL.
 */
export const L_PER_GAL = 3.785411784, G_PER_OZ = 28.349523125, ML_PER_FLOZ = 29.5735295625;
export const GAL_PER_FT3 = 7.48051945;

export const PRODUCTS = {
  cal65: { label: "Calcium hypochlorite 65% (cal-hypo)", form: "solid", pct: 65 },
  cal73: { label: "Calcium hypochlorite 73%", form: "solid", pct: 73 },
  dichlor: { label: "Dichlor (sodium dichloro-s-triazinetrione) 56%", form: "solid", pct: 56 },
  liq125: { label: "Liquid chlorine 12.5%", form: "liquid", pct: 12.5 },
  liq10: { label: "Liquid chlorine 10%", form: "liquid", pct: 10 },
  bleach825: { label: "Household bleach 8.25%", form: "liquid", pct: 8.25 },
  bleach6: { label: "Household bleach 6%", form: "liquid", pct: 6 },
} as const;
export type ProductId = keyof typeof PRODUCTS;

/** Grams of available chlorine to raise `ppm` in `gallons`. */
export const chlorineGrams = (gallons: number, ppm: number) => gallons * L_PER_GAL * ppm / 1000;

/** Product amount: solids in grams (and oz/lb), liquids in mL (and fl oz/gal). */
export function dose(gallons: number, ppm: number, form: "solid" | "liquid", pct: number) {
  const g = chlorineGrams(gallons, ppm);
  if (form === "solid") { const grams = g / (pct / 100); return { grams, oz: grams / G_PER_OZ, lb: grams / G_PER_OZ / 16, kg: grams / 1000, ml: NaN, floz: NaN, gal: NaN, liters: NaN }; }
  const ml = g / (pct / 100); // pct g per 100 mL → pct/100 g per mL
  return { grams: NaN, oz: NaN, lb: NaN, kg: NaN, ml, floz: ml / ML_PER_FLOZ, gal: ml / 1000 / L_PER_GAL, liters: ml / 1000 };
}

/** Side effects per 1 ppm of free chlorine added (stoichiometry): cal-hypo adds calcium hardness (as CaCO3) 100.09/141.8;
 *  dichlor adds cyanuric acid 129.07/141.8. */
export const CA_PER_FC = 100.09 / 141.81, CYA_PER_FC_DICHLOR = 129.07 / 141.81;

export type Shape = "rect" | "round" | "oval";
/** Pool volume in US gallons from feet (average depth). Round/oval use π/4. */
export function poolGallons(shape: Shape, lengthFt: number, widthFt: number, depthFt: number) {
  const ft3 = shape === "rect" ? lengthFt * widthFt * depthFt : shape === "round" ? Math.PI / 4 * lengthFt * lengthFt * depthFt : Math.PI / 4 * lengthFt * widthFt * depthFt;
  return ft3 * GAL_PER_FT3;
}

/** CDC hyperchlorination options for a diarrheal incident (cyanuric acid 15 ppm or less). */
export const CDC_HYPER = [{ ppm: 20, hours: 28 }, { ppm: 30, hours: 18 }, { ppm: 40, hours: 8.5 }] as const;
/** Breakpoint chlorination: raise free chlorine by 10 × combined chlorine. */
export const breakpointRise = (totalCl: number, freeCl: number) => Math.max(0, totalCl - freeCl) * 10;
