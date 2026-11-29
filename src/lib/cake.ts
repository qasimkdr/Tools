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

/** Ingredient line cost from a package: price × (amount used ÷ package size), same unit for both. */
export const lineCost = (pkgPrice: number, pkgSize: number, used: number) => (pkgSize > 0 ? pkgPrice * (used / pkgSize) : 0);
export type Line = { name: string; price: number; size: number; used: number };
/** URL-safe list: "name~price~size~used" rows joined by "|". */
export function parseLines(s: string): Line[] {
  return s.split("|").filter(Boolean).slice(0, 15).map((r) => { const [name = "", p = "", z = "", u = ""] = r.split("~"); return { name, price: Number(p) || 0, size: Number(z) || 0, used: Number(u) || 0 }; });
}
export const serializeLines = (l: Line[]) => l.map((x) => [x.name.replace(/[~|]/g, " "), x.price || "", x.size || "", x.used || ""].join("~")).join("|");
/** Servings of a tiered cake: sum over tiers (all the same shape and height). */
export function tierServings(shape: Shape, sizes: number[], heightIn = 4) {
  return sizes.reduce((a, d) => { const s = servings(shape, d, d, heightIn); return { wedding: a.wedding + s.wedding, party: a.party + s.party }; }, { wedding: 0, party: 0 });
}
