/**
 * Stem-and-leaf plots. Pure functions. The leaf unit is a power of ten: each value v becomes an integer n = round(v ÷ unit);
 * stem = n div 10 (truncated toward zero), leaf = |n| mod 10. Negative values use "−0" etc. stems.
 */
export type Row = { stem: string; key: number; leaves: number[]; leaves2?: number[] };

export function autoUnit(xs: number[]) {
  const maxAbs = Math.max(...xs.map(Math.abs), 1e-12);
  const decs = Math.max(0, ...xs.map((x) => { const s = String(x); const i = s.indexOf("."); return i < 0 ? 0 : s.length - i - 1; }));
  // two significant digits per value: leaf = last digit at the chosen unit
  if (decs > 0 && maxAbs < 100) return Math.pow(10, -Math.min(decs, 3));
  const mag = Math.floor(Math.log10(maxAbs));
  return Math.pow(10, Math.max(0, mag - 1));
}

function parts(v: number, unit: number) {
  const n = Math.round(v / unit);
  const neg = n < 0 || Object.is(n, -0) || (n === 0 && v < 0);
  const a = Math.abs(n);
  return { neg, stem: Math.floor(a / 10), leaf: a % 10 };
}
/** Build rows. split = 2 → each stem appears twice (leaves 0–4 and 5–9). Optional second data set for back-to-back plots. */
export function stemLeaf(xs: number[], unit: number, split: 1 | 2 | 5 = 1, ys?: number[]) {
  const all = ys ? xs.concat(ys) : xs;
  const key = (neg: boolean, stem: number, part: number) => (neg ? -(stem * split + part) - 1 : stem * split + part);
  const label = (k: number) => { const neg = k < 0; const kk = neg ? -k - 1 : k; const stem = Math.floor(kk / split); return { stem: `${neg ? "−" : ""}${stem}`, part: kk % split }; };
  const keys = all.map((v) => { const p = parts(v, unit); return key(p.neg, p.stem, Math.floor(p.leaf / (10 / split))); });
  const lo = Math.min(...keys), hi = Math.max(...keys);
  const rows: Row[] = [];
  for (let k = lo; k <= hi; k++) { const l = label(k); rows.push({ stem: l.stem + (split > 1 ? ["", "*", "t", "f", "s"][0] : ""), key: k, leaves: [], leaves2: ys ? [] : undefined }); }
  const put = (v: number, second: boolean) => { const p = parts(v, unit); const k = key(p.neg, p.stem, Math.floor(p.leaf / (10 / split))); const r = rows[k - lo]; (second ? r.leaves2! : r.leaves).push(p.leaf); };
  xs.forEach((v) => put(v, false)); ys?.forEach((v) => put(v, true));
  // negative rows: larger magnitude first is already handled by key order; sort leaves (negatives descending so the plot reads in value order)
  rows.forEach((r) => { const neg = r.key < 0; r.leaves.sort((a, b) => (neg ? b - a : a - b)); r.leaves2?.sort((a, b) => (neg ? b - a : a - b)); });
  return rows;
}
export const fmtUnit = (u: number) => (u >= 1 ? String(u) : u.toFixed(Math.round(-Math.log10(u))));
