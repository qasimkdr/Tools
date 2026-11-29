/** Matrix arithmetic with exact fractions (BigInt rationals). Pure functions. */
import { add, mul, sub, toStr, ZERO, ONE, type Q } from "./rational";
export type M = Q[][];
export const dims = (a: M) => [a.length, a[0]?.length ?? 0] as const;
export function multiply(a: M, b: M) {
  const [n, m] = dims(a), [m2, p] = dims(b);
  if (m !== m2) return null;
  const c: M = []; const work: string[][] = [];
  for (let i = 0; i < n; i++) { c.push([]); work.push([]); for (let j = 0; j < p; j++) {
    let s = ZERO; const terms: string[] = [];
    for (let k = 0; k < m; k++) { s = add(s, mul(a[i][k], b[k][j])); terms.push(`${wrap(a[i][k])}·${wrap(b[k][j])}`); }
    c[i].push(s); work[i].push(`${terms.join(" + ")} = ${toStr(s)}`);
  } }
  return { c, work };
}
const wrap = (q: Q) => (q.n < 0n || q.d !== 1n ? `(${toStr(q)})` : toStr(q));
export const addM = (a: M, b: M, sign = 1) => (dims(a)[0] === dims(b)[0] && dims(a)[1] === dims(b)[1] ? a.map((r, i) => r.map((x, j) => (sign > 0 ? add(x, b[i][j]) : sub(x, b[i][j])))) : null);
export const scale = (a: M, k: Q) => a.map((r) => r.map((x) => mul(x, k)));
export const transpose = (a: M) => a[0].map((_, j) => a.map((r) => r[j]));
export function identity(n: number): M { return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? ONE : ZERO))); }
export function power(a: M, k: number) {
  if (dims(a)[0] !== dims(a)[1] || k < 0 || k > 50) return null;
  let r = identity(a.length);
  for (let i = 0; i < k; i++) r = multiply(r, a)!.c;
  return r;
}
