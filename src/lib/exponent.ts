/** Exponents: exact integer powers (BigInt), real powers, solving for base/exponent, and exponent-rule simplification. */
import { add, mul, parseQ, sub, toStr, ZERO, type Q } from "./rational";

/** Exact b^n for integer b and non-negative integer n up to a size limit; null if too large. */
export function bigPow(b: bigint, n: number): bigint | null {
  if (n < 0 || n > 100000) return null;
  const digits = (b < 0n ? -b : b).toString().length * n;
  if (digits > 20000) return null;
  return b ** BigInt(n);
}
/** Real power with the rule for negative bases: allowed only when the exponent is an integer or a fraction with odd denominator. */
export function realPow(base: number, exp: Q): number {
  const e = Number(exp.n) / Number(exp.d);
  if (base >= 0) return Math.pow(base, e);
  if (exp.d === 1n) return Math.pow(base, e);
  if (exp.d % 2n === 1n) { const r = Math.pow(-base, e); return exp.n % 2n === 0n ? r : -r; }
  return NaN; // even root of a negative number
}
export const solveBase = (result: number, n: number) => (n !== 0 ? Math.pow(result, 1 / n) : NaN);
export const solveExponent = (result: number, base: number) => (base > 0 && base !== 1 && result > 0 ? Math.log(result) / Math.log(base) : NaN);

/**
 * Simplify a product/quotient of powers of one variable to a single exponent, e.g. "x^3 * x^-5 / x^2", "(x^2)^-3 * x",
 * "x^(1/2) * x^(3/2)". Returns the combined exponent and the steps.
 */
export function simplify(expr: string): { v: string; exp: Q; steps: string[] } | string {
  const t = expr.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/·|×/g, "*").replace(/÷/g, "/");
  if (!t) return "Type an expression such as x^3 * x^-5 / x^2.";
  // split at * or / outside brackets, keeping the operator at the start of each term
  const tokens: string[] = []; let depth = 0, cur = "";
  for (const ch of t) {
    if (ch === "(") depth++; else if (ch === ")") depth--;
    if ((ch === "*" || ch === "/") && depth === 0 && cur) { tokens.push(cur); cur = ch; } else cur += ch;
  }
  if (cur) tokens.push(cur);
  let total = ZERO, v = ""; const steps: string[] = []; const parts: string[] = [];
  const num = "(\\(-?[0-9./]+\\)|-?[0-9.]+)";
  const re = new RegExp(`^([*/]?)(?:\\(([a-z])(?:\\^${num})?\\)\\^${num}|([a-z])(?:\\^${num})?)$`);
  for (const tok of tokens) {
    const m = tok.match(re);
    if (!m) return `Couldn't read "${tok.replace(/^[*/]/, "")}". Use one letter with ^ powers, e.g. x^3, x^-2, x^(1/2) or (x^2)^3.`;
    const op = m[1] === "/" ? -1 : 1;
    const letter = m[2] || m[5];
    if (v && letter !== v) return "Use one variable only (the rules combine powers of the same base).";
    v = letter;
    const pq = (s?: string) => (s ? parseQ(s.replace(/[()]/g, "")) : parseQ("1"));
    let e: Q | null;
    if (m[2]) { const inner = pq(m[3]), outer = pq(m[4]); if (!inner || !outer) return "Couldn't read a power."; e = mul(inner, outer); steps.push(`Power of a power: (${v}^${toStr(inner)})^${toStr(outer)} = ${v}^${toStr(e)}`); }
    else { e = pq(m[6]); if (!e) return "Couldn't read a power."; }
    const signed = op === 1 ? e : sub(ZERO, e);
    if (op === -1) steps.push(`Quotient rule: dividing by ${v}^${toStr(e)} subtracts ${toStr(e)}`);
    parts.push(toStr(signed));
    total = add(total, signed);
  }
  steps.push(`Product rule: add the exponents ${parts.join(" + ").replace(/\+ -/g, "− ")} = ${toStr(total)}`);
  return { v, exp: total, steps };
}
