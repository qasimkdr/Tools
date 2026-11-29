/**
 * Investment cost basis. Pure functions.
 * Lot basis = shares × price + fees. Splits multiply shares and divide price (total basis unchanged).
 * Sale methods: FIFO (IRS default when shares aren't identified), LIFO, HIFO (highest cost first; specific identification),
 * average cost (allowed by the IRS for mutual-fund / DRIP shares). Long-term = held more than one year.
 */
export type Lot = { date: string; shares: number; price: number; fees: number };
export type Method = "fifo" | "lifo" | "hifo" | "avg";
export const lotBasis = (l: Lot) => l.shares * l.price + l.fees;

export function applySplit(lots: Lot[], ratio: number) {
  return ratio > 0 && ratio !== 1 ? lots.map((l) => ({ ...l, shares: l.shares * ratio, price: l.price / ratio })) : lots;
}
/** More than one year: sold after the same calendar date one year later. */
export function isLongTerm(buy: string, sell: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(buy) || !/^\d{4}-\d{2}-\d{2}$/.test(sell)) return null;
  const [y, m, d] = buy.split("-").map(Number);
  const anniv = `${y + 1}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return sell > anniv;
}
export type Used = { lot: Lot; shares: number; basis: number; long: boolean | null };
export function sell(lotsIn: Lot[], qty: number, method: Method, sellDate = "") {
  const lots = lotsIn.filter((l) => l.shares > 0);
  const totalShares = lots.reduce((a, l) => a + l.shares, 0), totalBasis = lots.reduce((a, l) => a + lotBasis(l), 0);
  const avg = totalShares > 0 ? totalBasis / totalShares : NaN;
  const order = method === "lifo" ? [...lots].reverse() : method === "hifo" ? [...lots].sort((a, b) => lotBasis(b) / b.shares - lotBasis(a) / a.shares) : lots;
  const used: Used[] = []; let left = qty;
  for (const l of order) {
    if (left <= 1e-12) break;
    const take = Math.min(l.shares, left);
    const per = method === "avg" ? avg : lotBasis(l) / l.shares;
    used.push({ lot: l, shares: take, basis: take * per, long: isLongTerm(l.date, sellDate) });
    left -= take;
  }
  const soldBasis = used.reduce((a, u) => a + u.basis, 0);
  return { totalShares, totalBasis, avg, used, soldBasis, short: left > 1e-9 };
}
