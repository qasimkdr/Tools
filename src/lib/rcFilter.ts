/** First-order RC filters. Pure functions. fc = 1/(2πRC), τ = RC. */
export const fc = (r: number, c: number) => 1 / (2 * Math.PI * r * c);
export const rFor = (f: number, c: number) => 1 / (2 * Math.PI * f * c);
export const cFor = (f: number, r: number) => 1 / (2 * Math.PI * f * r);
/** Magnitude (ratio) and phase (degrees) at frequency f. */
export function response(f: number, fcut: number, type: "low" | "high") {
  const k = f / fcut, den = Math.sqrt(1 + k * k);
  const mag = type === "low" ? 1 / den : k / den;
  const phase = type === "low" ? -Math.atan(k) * 180 / Math.PI : 90 - Math.atan(k) * 180 / Math.PI;
  return { mag, db: 20 * Math.log10(mag), phase };
}
/** Effective −3 dB point of n identical, buffered first-order stages. */
export const cascadeFc = (fcut: number, n: number, type: "low" | "high") => { const k = Math.sqrt(Math.pow(2, 1 / n) - 1); return type === "low" ? fcut * k : fcut / k; };
/** Engineering formatting with SI prefixes. */
export function si(x: number, unit: string, digits = 4) {
  if (!Number.isFinite(x) || x === 0) return `${x} ${unit}`;
  const P: [number, string][] = [[1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"]];
  const a = Math.abs(x); const [m, p] = P.find(([v]) => a >= v * 0.9999) ?? P[P.length - 1];
  return `${Number((x / m).toPrecision(digits))} ${p}${unit}`;
}
