/** Cake pricing and serving estimates. Pure functions. */
export type CakeCosts = { ingredients: number; decorations: number; packaging: number; hours: number; rate: number; overheadPct: number; delivery: number };
export function cakeCost(c: CakeCosts) {
  const materials = c.ingredients + c.decorations + c.packaging;
  const labor = c.hours * c.rate;
  const overhead = materials * (c.overheadPct / 100);
  const total = materials + labor + overhead + c.delivery;
  return { materials, labor, overhead, delivery: c.delivery, total };
}
/** Price from cost with a markup on cost, or a profit margin on price. */
export const priceFromMarkup = (cost: number, markupPct: number) => cost * (1 + markupPct / 100);
export const priceFromMargin = (cost: number, marginPct: number) => (marginPct < 100 ? cost / (1 - marginPct / 100) : NaN);
export const marginOf = (cost: number, price: number) => (price > 0 ? (price - cost) / price * 100 : 0);
export const markupOf = (cost: number, price: number) => (cost > 0 ? (price - cost) / cost * 100 : 0);

/** Servings by geometry, Wilton's basis: a 4-inch-tall cake cut into 1×2 in (wedding) or 1.5×2 in (party) pieces. */
export type Shape = "round" | "square" | "sheet";
export const WEDDING_SQIN = 2, PARTY_SQIN = 3;
export function topArea(shape: Shape, a: number, b = a) { return shape === "round" ? Math.PI * (a / 2) ** 2 : shape === "square" ? a * a : a * b; }
export function servings(shape: Shape, a: number, b: number, heightIn = 4) {
  const area = topArea(shape, a, b), h = heightIn / 4;
  return { area, wedding: Math.floor((area / WEDDING_SQIN) * h), party: Math.floor((area / PARTY_SQIN) * h) };
}
