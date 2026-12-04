/**
 * Feet-inch-fraction arithmetic for construction. Everything is held in inches with a dimension
 * (0 = plain number, 1 = length, 2 = area, 3 = volume). 1 in = 2.54 cm exactly; 1 ft = 12 in; 1 yd = 36 in.
 * Lengths need a unit: 10' 6 1/2", 10ft 6-1/2in, 3.5 m, 120 cm, 2 yd. A bare number after feet is inches (5' 6).
 * Bare numbers elsewhere are multipliers/divisors: 12' 3" × 4, 30' ÷ 16".
 */
export type Val = { v: number; dim: number }; // v in inches^dim
const UNIT_IN: Record<string, number> = { "'": 12, "′": 12, ft: 12, feet: 12, foot: 12, '"': 1, "″": 1, in: 1, inch: 1, inches: 1, yd: 36, yard: 36, yards: 36, m: 100 / 2.54, cm: 1 / 2.54, mm: 0.1 / 2.54 };

type Tok = { t: "num"; v: Val } | { t: "op"; v: string };

const NUM = String.raw`(\d+(?:\.\d+)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+))?|(\d+)\/(\d+)`;
const UNIT = String.raw`\s*(feet|foot|ft|inches|inch|in|yards|yard|yd|mm|cm|m|'|′|"|″)?`;

function numOf(m: RegExpExecArray): number {
  if (m[4]) return Number(m[4]) / Number(m[5]);
  const whole = Number(m[1]);
  return m[2] ? whole + Number(m[2]) / Number(m[3]) : whole;
}

export function tokenize(src: string): Tok[] | string {
  const s = src.replace(/[×xX*]/g, "*").replace(/−/g, "-");
  const toks: Tok[] = [];
  let i = 0;
  const re = new RegExp(`^(?:${NUM})${UNIT}`, "i");
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if ("+-*()".includes(ch) || ch === "÷") { toks.push({ t: "op", v: ch === "÷" ? "/" : ch }); i++; continue; }
    if (ch === "/") { toks.push({ t: "op", v: "/" }); i++; continue; }
    const m = re.exec(s.slice(i));
    if (!m) return `Couldn't read "${s.slice(i, i + 12)}".`;
    const n = numOf(m), unit = m[6]?.toLowerCase();
    i += m[0].length;
    if (!unit) { toks.push({ t: "num", v: { v: n, dim: 0 } }); continue; }
    let inches = n * UNIT_IN[unit];
    // feet followed directly by inches: 5' 6", 5' 6 1/2, 5 ft 6 in
    if (UNIT_IN[unit] === 12) {
      const m2 = new RegExp(`^\\s*(?:${NUM})\\s*(inches|inch|in|"|″)?`, "i").exec(s.slice(i));
      if (m2 && !/^\s*(?:\d+(?:\.\d+)?)\s*(?:feet|foot|ft|'|′|yd|yards?|mm|cm|m)/i.test(s.slice(i))) { inches += numOf(m2); i += m2[0].length; }
    }
    toks.push({ t: "num", v: { v: inches, dim: 1 } });
  }
  return toks;
}

/** Evaluate with × ÷ before + −, parentheses, and dimension checks. */
export function evaluate(src: string): Val | string {
  const parsed = tokenize(src);
  if (typeof parsed === "string") return parsed;
  const toks: Tok[] = parsed;
  if (!toks.length) return "Type a measurement, e.g. 10' 6 1/2\" + 3' 4\".";
  let p = 0;
  const peek = () => toks[p];
  function primary(): Val | string {
    const t = toks[p++];
    if (!t) return "The expression ends too early.";
    if (t.t === "op" && t.v === "-") { const x = primary(); return typeof x === "string" ? x : { v: -x.v, dim: x.dim }; }
    if (t.t === "op" && t.v === "(") { const x = sum(); if (typeof x === "string") return x; const c = toks[p++]; if (!c || c.t !== "op" || c.v !== ")") return "Missing a closing bracket."; return x; }
    if (t.t === "num") return t.v;
    return `Unexpected "${t.v}".`;
  }
  function product(): Val | string {
    let a = primary(); if (typeof a === "string") return a;
    for (;;) {
      const t = peek(); if (!t || t.t !== "op" || (t.v !== "*" && t.v !== "/")) return a;
      p++; const b = primary(); if (typeof b === "string") return b;
      if (t.v === "*") a = { v: a.v * b.v, dim: a.dim + b.dim };
      else { if (b.v === 0) return "Can't divide by zero."; a = { v: a.v / b.v, dim: a.dim - b.dim }; }
    }
  }
  function sum(): Val | string {
    let a = product(); if (typeof a === "string") return a;
    for (;;) {
      const t = peek(); if (!t || t.t !== "op" || (t.v !== "+" && t.v !== "-")) return a;
      p++; const b = product(); if (typeof b === "string") return b;
      if (a.dim !== b.dim) return a.dim === 0 || b.dim === 0 ? "Add lengths to lengths: give every measurement a unit (', \", ft, in, m, cm, mm)." : "You can't add a length to an area or volume.";
      a = { v: t.v === "+" ? a.v + b.v : a.v - b.v, dim: a.dim };
    }
  }
  const r = sum();
  if (typeof r === "string") return r;
  if (p < toks.length) return "Check the expression: an operator may be missing between two values.";
  if (r.dim < 0 || r.dim > 3) return "That result isn't a length, area or volume.";
  return r;
}

/** Inches → feet-inch-fraction string rounded to 1/den inch, fraction reduced. */
export function toFtIn(inches: number, den = 16): string {
  const neg = inches < 0; let t = Math.round(Math.abs(inches) * den);
  const ft = Math.floor(t / (12 * den)); t -= ft * 12 * den;
  const whole = Math.floor(t / den); let num = t - whole * den, d = den;
  while (num && num % 2 === 0 && d % 2 === 0) { num /= 2; d /= 2; }
  const inch = num ? (whole ? `${whole} ${num}/${d}` : `${num}/${d}`) : `${whole}`;
  return `${neg ? "−" : ""}${ft ? `${ft}′ ` : ""}${inch}″`;
}

/** Inches → inches-and-fraction string (e.g. 126 1/2″). */
export function toInFrac(inches: number, den = 16): string {
  const neg = inches < 0; const t = Math.round(Math.abs(inches) * den);
  const whole = Math.floor(t / den); let num = t - whole * den, d = den;
  while (num && num % 2 === 0 && d % 2 === 0) { num /= 2; d /= 2; }
  return `${neg ? "−" : ""}${num ? (whole ? `${whole} ${num}/${d}` : `${num}/${d}`) : whole}″`;
}

/** Right triangle from rise and run (inches): diagonal, angle and pitch per 12. */
export function triangle(rise: number, run: number) {
  const diag = Math.hypot(rise, run);
  return { diag, angle: (Math.atan2(rise, run) * 180) / Math.PI, pitch: (rise / run) * 12 };
}
