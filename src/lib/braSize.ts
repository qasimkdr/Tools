/**
 * Bra size from underbust and bust measurements. Pure functions.
 * US/UK (modern method): band = underbust rounded to the nearest even inch (ties round up); cup = bust − band (inches),
 * one letter per inch. EU: converted from the US/UK size (band 32 = 70, 34 = 75 …; UK DD = EU E).
 */
export const US_CUPS = ["AA", "A", "B", "C", "D", "DD (E)", "DDD (F)", "G", "H", "I", "J", "K"];
export const UK_CUPS = ["AA", "A", "B", "C", "D", "DD", "E", "F", "FF", "G", "GG", "H"];
export const EU_CUPS = ["AA", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"];

export function usBand(underIn: number) { const r = Math.round(underIn); return r % 2 === 0 ? r : r + 1; }
export function usUk(underIn: number, bustIn: number) {
  const band = usBand(underIn);
  const diff = bustIn - band;
  const idx = Math.max(0, Math.round(diff)); // 0 = AA (under 1"), 1 = A …
  return { band, diff, idx, us: US_CUPS[Math.min(idx, US_CUPS.length - 1)], uk: UK_CUPS[Math.min(idx, UK_CUPS.length - 1)], over: idx >= US_CUPS.length };
}
/** EU size by the usual conversion from US/UK: band 32 → 70, 34 → 75 … (5 cm per 2 in); cups after D shift (UK DD = EU E). */
export function euFrom(band: number, idx: number) {
  return { band: 70 + ((band - 32) / 2) * 5, cup: EU_CUPS[Math.min(idx, EU_CUPS.length - 1)] };
}
/** Sister sizes keep roughly the same cup volume: band up 2 → cup down one, band down 2 → cup up one. */
export function sisters(band: number, idx: number) {
  return [{ band: band - 2, idx: idx + 1 }, { band, idx }, { band: band + 2, idx: idx - 1 }].filter((x) => x.idx >= 0 && x.idx < US_CUPS.length && x.band >= 26);
}
