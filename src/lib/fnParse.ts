/**
 * Compile a math expression in x and y (e.g. "x + y", "2x*y^2 - sin(x)", "e^(-x)") into a function, without eval().
 * Supports + − × ÷ ^ (right-assoc), unary minus, brackets, implicit multiplication (2x, 3(x+y), xy),
 * sin cos tan exp ln log sqrt abs, constants pi and e. Pure.
 */
export type Fn = (x: number, y: number) => number;
type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };
const FUNCS: Record<string, (a: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs };

function lex(src: string): Tok[] | string {
  const s = src.toLowerCase().replace(/[−–]/g, "-").replace(/×|·/g, "*").replace(/÷/g, "/").replace(/\*\*/g, "^").replace(/π/g, "pi");
  const out: Tok[] = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const n = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/);
    if (n) { out.push({ t: "num", v: Number(n[0]) }); i += n[0].length; continue; }
    const f = s.slice(i).match(/^(sin|cos|tan|exp|ln|log|sqrt|abs|pi)/);
    if (f) { out.push({ t: "id", v: f[1] }); i += f[1].length; continue; }
    if (c === "x" || c === "y" || c === "e") { out.push({ t: "id", v: c }); i++; continue; }
    if ("+-*/^()".includes(c)) { out.push({ t: "op", v: c }); i++; continue; }
    return `Unexpected "${c}". Use x, y, numbers, + − * / ^, brackets and sin, cos, tan, exp, ln, sqrt, abs.`;
  }
  // implicit multiplication
  const res: Tok[] = [];
  out.forEach((tk, k) => {
    const p = out[k - 1];
    const endsValue = p && (p.t === "num" || (p.t === "id" && !(p.v in FUNCS)) || (p.t === "op" && p.v === ")"));
    const startsValue = tk.t === "num" || tk.t === "id" || (tk.t === "op" && tk.v === "(");
    if (endsValue && startsValue) res.push({ t: "op", v: "*" });
    res.push(tk);
  });
  return res;
}

export function compile(src: string): Fn | string {
  const lexed = lex(src);
  if (typeof lexed === "string") return lexed;
  const tk: Tok[] = lexed;
  if (!tk.length) return "Enter f(x, y), for example x + y.";
  let p = 0;
  const peek = () => tk[p], isOp = (v: string) => peek()?.t === "op" && peek()!.v === v;
  function primary(): Fn {
    const t = tk[p++];
    if (!t) throw new Error("The expression ends too early.");
    if (t.t === "num") { const v = t.v; return () => v; }
    if (t.t === "id") {
      if (t.v === "x") return (x) => x;
      if (t.v === "y") return (_x, y) => y;
      if (t.v === "pi") return () => Math.PI;
      if (t.v === "e") return () => Math.E;
      const f = FUNCS[t.v];
      if (!isOp("(")) throw new Error(`Write ${t.v}(…) with brackets.`);
      p++; const a = expr(); if (!isOp(")")) throw new Error("A bracket isn't closed."); p++;
      return (x, y) => f(a(x, y));
    }
    if (t.v === "(") { const a = expr(); if (!isOp(")")) throw new Error("A bracket isn't closed."); p++; return a; }
    throw new Error(`Unexpected "${t.v}".`);
  }
  function power(): Fn { const b = primary(); if (isOp("^")) { p++; const e = unary(); return (x, y) => Math.pow(b(x, y), e(x, y)); } return b; }
  function unary(): Fn { if (isOp("-")) { p++; const a = unary(); return (x, y) => -a(x, y); } if (isOp("+")) { p++; return unary(); } return power(); }
  function term(): Fn { let l = unary(); while (isOp("*") || isOp("/")) { const op = tk[p++].v; const r = unary(), L = l; l = op === "*" ? (x, y) => L(x, y) * r(x, y) : (x, y) => L(x, y) / r(x, y); } return l; }
  function expr(): Fn { let l = term(); while (isOp("+") || isOp("-")) { const op = tk[p++].v; const r = term(), L = l; l = op === "+" ? (x, y) => L(x, y) + r(x, y) : (x, y) => L(x, y) - r(x, y); } return l; }
  try { const f = expr(); if (p < tk.length) return `Unexpected "${(tk[p] as { v: string | number }).v}".`; return f; } catch (e) { return (e as Error).message; }
}
