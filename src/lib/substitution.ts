/**
 * Solve 2×2 or 3×3 linear systems by the substitution method with exact fractions and readable steps. Pure functions.
 * An equation is stored as coefficients a[0..n-1] and a constant c meaning a·vars = c.
 */
import { add, div, isZero, mul, parseQ, q, sub, toNum, toStr, ZERO, ONE, type Q } from "./rational";

export const VARS = ["x", "y", "z"] as const;
export type Eq = { a: Q[]; c: Q };

const neg = (v: Q) => sub(ZERO, v);
const isOne = (v: Q) => v.n === 1n && v.d === 1n;
const absQ = (v: Q) => (v.n < 0n ? neg(v) : v);
const cmp = (a: Q, b: Q) => { const d = sub(a, b); return d.n < 0n ? -1 : d.n > 0n ? 1 : 0; };

/** "2x + 3y = 7", "y = 2x - 1", "x/2 + 1/3y = 4" (implicit coefficients, fractions, decimals; variables on either side). */
export function parseEquation(src: string, n: number): Eq | string {
  const t = src.toLowerCase().replace(/[−–]/g, "-").replace(/\s+/g, "").replace(/·|×/g, "*");
  const sides = t.split("=");
  if (sides.length !== 2 || !sides[0] || !sides[1]) return "Each equation needs exactly one = sign, e.g. 2x + 3y = 7.";
  const a: Q[] = Array.from({ length: n }, () => ZERO); let c = ZERO;
  for (let s = 0; s < 2; s++) {
    const side = sides[s], sign = s === 0 ? ONE : neg(ONE);
    const re = /([+-]?)(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?|\.\d+)?\*?([a-z])?(?:\/(\d+(?:\.\d+)?))?/g;
    let pos = 0, m: RegExpExecArray | null;
    while (pos < side.length) {
      re.lastIndex = pos; m = re.exec(side);
      if (!m || m.index !== pos || m[0] === "" || m[0] === "+" || m[0] === "-") return `Couldn't read "${sides[s]}". Use terms like 3x, -y/2 or 1/4z, without brackets.`;
      const [, sg, num, v, den] = m;
      let k: Q | null = num ? parseQ(num) : ONE;
      if (!k) return `Couldn't read the number "${num}".`;
      if (den) { const d = parseQ(den); if (!d || isZero(d)) return "Division by zero in an equation."; k = div(k, d); }
      if (sg === "-") k = neg(k);
      k = mul(k, sign);
      if (v) {
        const i = VARS.indexOf(v as (typeof VARS)[number]);
        if (i < 0 || i >= n) return `Use only the variables ${VARS.slice(0, n).join(", ")} (found "${v}").`;
        a[i] = add(a[i], k);
      } else if (num) c = sub(c, k); // constants move to the right-hand side
      else return `Couldn't read "${sides[s]}".`;
      pos += m[0].length;
    }
  }
  return { a, c };
}

/** Pretty-print a linear expression Σ a_i·v_i (+ const). */
export function fmtLinear(a: Q[], konst: Q | null = null) {
  const parts: string[] = [];
  a.forEach((k, i) => {
    if (isZero(k)) return;
    const s = k.n < 0n ? "−" : "+", m = absQ(k);
    const coef = isOne(m) ? "" : m.d === 1n ? toStr(m) : `(${toStr(m)})`;
    parts.push(`${s} ${coef}${VARS[i]}`);
  });
  if (konst && !isZero(konst)) parts.push(`${konst.n < 0n ? "−" : "+"} ${toStr(absQ(konst))}`);
  if (!parts.length) return "0";
  const out = parts.join(" ");
  return out.startsWith("+ ") ? out.slice(2) : "−" + out.slice(2);
}
export const fmtEq = (e: Eq) => `${fmtLinear(e.a)} = ${toStr(e.c).replace("-", "−")}`;
export const fmtQ = (v: Q) => toStr(v).replace("-", "−");

export type Step = { title: string; lines: string[] };
export type Solution =
  | { kind: "unique"; values: Q[]; steps: Step[] }
  | { kind: "none"; steps: Step[] }
  | { kind: "infinite"; steps: Step[]; free: string };

export function solveBySubstitution(eqs: Eq[]): Solution {
  const n = eqs.length; const steps: Step[] = [];
  let rows = eqs.map((e, i) => ({ ...e, label: `(${i + 1})` }));
  const active = new Set<number>(VARS.slice(0, n).map((_, i) => i));
  const isolated: { v: number; a: Q[]; c: Q }[] = []; // v = c − Σ a_k·x_k (over other vars)
  let round = 0;
  while (active.size && rows.length) {
    // Pick the easiest variable to isolate: coefficient ±1 first, then the smallest |coefficient|.
    let best: { r: number; v: number; k: Q } | null = null;
    rows.forEach((row, r) => active.forEach((v) => {
      const k = row.a[v]; if (isZero(k)) return;
      if (!best) { best = { r, v, k }; return; }
      const b = best as { r: number; v: number; k: Q };
      const s1 = isOne(absQ(k)) ? 0 : 1, s0 = isOne(absQ(b.k)) ? 0 : 1;
      if (s1 < s0 || (s1 === s0 && cmp(absQ(k), absQ(b.k)) < 0)) best = { r, v, k };
    }));
    if (!best) break;
    const { r, v, k } = best as { r: number; v: number; k: Q };
    const piv = rows[r], name = VARS[v];
    const others = piv.a.map((x, i) => (i === v ? ZERO : div(x, k)));
    const c = div(piv.c, k);
    isolated.push({ v, a: others, c });
    const expr = fmtLinear(others.map(neg), c);
    round++;
    const st: Step = { title: `Step ${round}: solve equation ${piv.label} for ${name}`, lines: [`${fmtEq(piv)}`] };
    if (!isOne(k)) st.lines.push(`Divide by ${fmtQ(k)}: ${name} = ${expr}`); else st.lines.push(`${name} = ${expr}`);
    steps.push(st);
    active.delete(v);
    const rest = rows.filter((_, i) => i !== r);
    const next: typeof rows = [];
    for (const row of rest) {
      const f = row.a[v];
      const sub1 = { a: row.a.map((x, i) => (i === v ? ZERO : sub(x, mul(f, others[i])))), c: sub(row.c, mul(f, c)) };
      const label = `${row.label.replace(/\)$/, "")}′)`;
      const s2: Step = { title: `Substitute ${name} = ${expr} into equation ${row.label}`, lines: [] };
      if (isZero(f)) s2.lines.push(`${row.label} has no ${name} term, so it is unchanged: ${fmtEq(row)}`);
      else s2.lines.push(`${fmtLinear(row.a.map((x, i) => (i === v ? ZERO : x)))}${isZero(f) ? "" : ` ${f.n < 0n ? "−" : "+"} ${isOne(absQ(f)) ? "" : absQ(f).d === 1n ? fmtQ(absQ(f)) : `(${fmtQ(absQ(f))})`}(${expr}) = ${fmtQ(row.c)}`}`.replace(/^0 \+ /, "").replace(/^0 − /, "−"), `Simplify: ${fmtEq(sub1)}`);
      if (sub1.a.every(isZero)) {
        if (isZero(sub1.c)) { s2.lines.push("0 = 0 is always true: this equation adds no new information."); steps.push(s2); continue; }
        s2.lines.push(`0 = ${fmtQ(sub1.c)} is impossible, so the system has no solution (the lines/planes never meet).`);
        steps.push(s2); return { kind: "none", steps };
      }
      steps.push(s2);
      next.push({ ...sub1, label });
    }
    rows = next;
  }
  if (active.size) {
    const free = [...active].map((i) => VARS[i]).join(", ");
    steps.push({ title: "Result", lines: [`No equation is left to pin down ${free}, so there are infinitely many solutions (${free} can take any value).`] });
    return { kind: "infinite", steps, free };
  }
  // Back-substitution in reverse order of isolation.
  const values: Q[] = Array.from({ length: n }, () => ZERO);
  const back: Step = { title: "Back-substitute", lines: [] };
  for (let i = isolated.length - 1; i >= 0; i--) {
    const it = isolated[i];
    let val = it.c; it.a.forEach((k, j) => { if (j !== it.v && !isZero(k)) val = sub(val, mul(k, values[j])); });
    values[it.v] = val;
    const known = it.a.some((k, j) => j !== it.v && !isZero(k));
    back.lines.push(known ? `${VARS[it.v]} = ${fmtLinear(it.a.map(neg), it.c)} = ${fmtQ(val)}` : `${VARS[it.v]} = ${fmtQ(val)}`);
  }
  steps.push(back);
  return { kind: "unique", values, steps };
}

/** Plug a solution back into each original equation (left side value vs right side). */
export const check = (eqs: Eq[], v: Q[]) => eqs.map((e) => { let l = ZERO; e.a.forEach((k, i) => { l = add(l, mul(k, v[i])); }); return { lhs: l, rhs: e.c, ok: isZero(sub(l, e.c)) }; });
export const decimal = (v: Q) => { const x = toNum(v); return Number.isInteger(x) ? String(x) : Number(x.toPrecision(10)).toString(); };
export { q, toStr };
