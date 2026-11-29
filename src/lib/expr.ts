/**
 * Evaluate a numerical expression step by step in order of operations (parentheses, exponents, × ÷ left to right,
 * + − left to right). Exact fractions where possible (BigInt rationals); falls back to decimals for roots. Pure functions.
 */
import { add, div, isZero, mul, parseQ, q, sub, toNum, toStr, type Q } from "./rational";

type V = { q: Q | null; f: number };
type Node =
  | { t: "num"; v: V; paren?: boolean }
  | { t: "bin"; op: "+" | "-" | "*" | "/" | "^"; l: Node; r: Node; paren?: boolean }
  | { t: "neg"; x: Node; paren?: boolean }
  | { t: "fn"; name: "sqrt" | "abs"; x: Node; paren?: boolean };

const vq = (x: Q): V => ({ q: x, f: toNum(x) });
const vf = (f: number): V => ({ q: null, f });
let DEC = false; // show terminating fractions as decimals (set when the input contains a decimal point)
const terminating = (d: bigint) => { let x = d; while (x % 2n === 0n) x /= 2n; while (x % 5n === 0n) x /= 5n; return x === 1n; };
export function fmtV(v: V, forceFrac = false) {
  if (v.q && (!DEC || forceFrac || !terminating(v.q.d) || v.q.d === 1n)) return toStr(v.q).replace(/^-/, "−");
  if (v.q) return String(Number(v.f.toPrecision(15))).replace(/^-/, "−");
  const f = Number(v.f.toPrecision(12));
  return String(f).replace(/^-/, "−");
}

function tokenize(src: string): string[] | string {
  const s = src.replace(/×|·/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-").replace(/√/g, "sqrt").replace(/\*\*/g, "^").toLowerCase();
  const out: string[] = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
    if (num) { out.push(num[1]); i += num[1].length; continue; }
    const fn = s.slice(i).match(/^(sqrt|abs)/);
    if (fn) { out.push(fn[1]); i += fn[1].length; continue; }
    if ("+-*/^()[]{}".includes(c)) { out.push(c === "[" || c === "{" ? "(" : c === "]" || c === "}" ? ")" : c); i++; continue; }
    return `Unexpected character "${src.trim()[Math.min(i, src.trim().length - 1)] ?? c}". Use numbers, + − × ÷ ^, brackets, sqrt() and abs().`;
  }
  // implicit multiplication: 2(3), )(, )2, 2sqrt
  const res: string[] = [];
  for (let k = 0; k < out.length; k++) {
    const a = out[k - 1], b = out[k];
    if (k > 0 && (/^[\d.]/.test(a) || a === ")") && (b === "(" || /^[\d.]/.test(b) || b === "sqrt" || b === "abs") && !(/^[\d.]/.test(a) && /^[\d.]/.test(b))) res.push("*");
    res.push(b);
  }
  return res;
}

export function parse(src: string): Node | string {
  const tk = tokenize(src);
  if (typeof tk === "string") return tk;
  if (!tk.length) return "Type an expression, e.g. 3 + 4 × (2 − 5)^2.";
  let p = 0;
  const peek = () => tk[p], next = () => tk[p++];
  function primary(): Node {
    const t = next();
    if (t === undefined) throw new Error("The expression ends too early.");
    if (t === "(") { const e = expr(); if (next() !== ")") throw new Error("A bracket isn't closed."); return { ...e, paren: true }; }
    if (t === "sqrt" || t === "abs") { if (peek() !== "(") throw new Error(`Write ${t}(…) with brackets.`); next(); const e = expr(); if (next() !== ")") throw new Error("A bracket isn't closed."); return { t: "fn", name: t, x: e }; }
    if (/^[\d.]/.test(t)) { const qq = parseQ(t); if (!qq) throw new Error(`Couldn't read "${t}".`); return { t: "num", v: vq(qq) }; }
    throw new Error(t === ")" ? "There's a closing bracket without an opening one." : `Unexpected "${t}".`);
  }
  function power(): Node { const b = primary(); if (peek() === "^") { next(); return { t: "bin", op: "^", l: b, r: unary() }; } return b; }
  function unary(): Node { if (peek() === "-") { next(); const x = unary(); if (x.t === "num" && !x.paren && x.v.q) return { t: "num", v: vq(sub(q(0n), x.v.q)) }; return { t: "neg", x }; } if (peek() === "+") { next(); return unary(); } return power(); }
  function term(): Node { let l = unary(); while (peek() === "*" || peek() === "/") { const op = next() as "*" | "/"; l = { t: "bin", op, l, r: unary() }; } return l; }
  function expr(): Node { let l = term(); while (peek() === "+" || peek() === "-") { const op = next() as "+" | "-"; l = { t: "bin", op, l, r: term() }; } return l; }
  try {
    const e = expr();
    if (p < tk.length) return tk[p] === ")" ? "There's a closing bracket without an opening one." : `Unexpected "${tk[p]}".`;
    return e;
  } catch (err) { return (err as Error).message; }
}

const PREC: Record<string, number> = { fn: 4, "^": 3, neg: 2.5, "*": 2, "/": 2, "+": 1, "-": 1 };
const SYM: Record<string, string> = { "+": "+", "-": "−", "*": "×", "/": "÷", "^": "^" };

export function show(n: Node, top = true): string {
  let s: string;
  if (n.t === "num") s = n.v.f < 0 && !top ? `(${fmtV(n.v)})` : fmtV(n.v);
  else if (n.t === "neg") s = `−${show(n.x, false)}`;
  else if (n.t === "fn") s = `${n.name === "sqrt" ? "√" : "abs"}(${show(n.x, true)})`;
  else s = `${show(n.l, false)} ${SYM[n.op]} ${show(n.r, false)}`;
  return n.paren && n.t !== "num" ? `(${s})` : s;
}

function compute(n: Node): V {
  if (n.t === "num") return n.v;
  if (n.t === "neg") { const x = (n.x as { v: V }).v; return x.q ? vq(sub(q(0n), x.q)) : vf(-x.f); }
  if (n.t === "fn") { const x = (n.x as { v: V }).v; if (n.name === "abs") return x.q ? vq(x.q.n < 0n ? sub(q(0n), x.q) : x.q) : vf(Math.abs(x.f)); if (x.f < 0) throw new Error("The square root of a negative number isn't a real number."); const r = Math.sqrt(x.f); const ri = Math.round(r); if (x.q && x.q.d === 1n && BigInt(ri) * BigInt(ri) === x.q.n) return vq(q(BigInt(ri))); return vf(r); }
  const a = (n.l as { v: V }).v, b = (n.r as { v: V }).v;
  if (n.op === "/" && b.f === 0) throw new Error("Division by zero is undefined.");
  if (a.q && b.q) {
    if (n.op === "+") return vq(add(a.q, b.q));
    if (n.op === "-") return vq(sub(a.q, b.q));
    if (n.op === "*") return vq(mul(a.q, b.q));
    if (n.op === "/") return vq(div(a.q, b.q));
    if (b.q.d === 1n && b.q.n >= -64n && b.q.n <= 64n) {
      if (isZero(a.q) && b.q.n < 0n) throw new Error("0 to a negative power is undefined.");
      const e = Number(b.q.n), base = e < 0 ? div(q(1n), a.q) : a.q, k = BigInt(Math.abs(e));
      return vq(q(base.n ** k, base.d ** k));
    }
  }
  const r = n.op === "+" ? a.f + b.f : n.op === "-" ? a.f - b.f : n.op === "*" ? a.f * b.f : n.op === "/" ? a.f / b.f : Math.pow(a.f, b.f);
  if (Number.isNaN(r)) throw new Error("That power of a negative number isn't a real number.");
  return vf(r);
}
const verb: Record<string, string> = { "+": "Add", "-": "Subtract", "*": "Multiply", "/": "Divide", "^": "Exponent" };

export type Step = { rule: string; expr: string };
/** Reduce one operation at a time: deepest brackets first, then ^, then × ÷ (left to right), then + − (left to right). */
export function evaluate(src: string): { value: V; steps: Step[]; start: string } | string {
  DEC = src.includes(".");
  let root = parse(src);
  if (typeof root === "string") return root;
  const start = show(root);
  const steps: Step[] = [];
  try {
    for (let guard = 0; guard < 500 && root.t !== "num"; guard++) {
      let best: { node: Node; depth: number; prec: number; idx: number } | null = null; let idx = 0;
      const walk = (n: Node, depth: number) => {
        const d = depth + (n.paren || n.t === "fn" ? 1 : 0);
        if (n.t === "bin") { walk(n.l, d); }
        else if (n.t === "neg" || n.t === "fn") walk(n.x, d);
        const ready = n.t === "bin" ? n.l.t === "num" && n.r.t === "num" : n.t === "neg" || n.t === "fn" ? n.x.t === "num" : false;
        const myIdx = idx++;
        if (ready) {
          const prec = PREC[n.t === "bin" ? n.op : n.t];
          if (!best || d > best.depth || (d === best.depth && prec > best.prec) || (d === best.depth && prec === best.prec && myIdx < best.idx && n.t !== "bin")) best = { node: n, depth: d, prec, idx: myIdx };
        }
        if (n.t === "bin") walk(n.r, d);
      };
      walk(root, 0);
      if (!best) break;
      const b = (best as { node: Node }).node;
      const v = compute(b);
      const desc = b.t === "bin" ? `${verb[b.op]}: ${show(b.l, false)} ${SYM[b.op]} ${show(b.r, false)} = ${fmtV(v)}` : b.t === "neg" ? `Negate: −(${show(b.x)}) = ${fmtV(v)}` : `${(b as { name?: string }).name === "sqrt" ? "Square root" : "Absolute value"}: ${show(b)} = ${fmtV(v)}`;
      const replace = (n: Node): Node => (n === b ? { t: "num", v } : n.t === "bin" ? { ...n, l: replace(n.l), r: replace(n.r) } : n.t === "neg" || n.t === "fn" ? { ...n, x: replace(n.x) } : n);
      root = replace(root);
      steps.push({ rule: desc, expr: show(root) });
    }
  } catch (err) { return (err as Error).message; }
  return { value: (root as { v: V }).v, steps, start };
}
