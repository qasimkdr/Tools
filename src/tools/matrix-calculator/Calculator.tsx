"use client";
import { Segmented } from "@/components/calc/ui";
import { ResultCard } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { parseQ, toStr, toNum, type Q } from "@/lib/rational";
import { addM, dims, multiply, power, scale, transpose, type M } from "@/lib/matrixOps";

type Op = "mul" | "add" | "sub" | "scalar" | "transpose" | "power";
const OPS: { id: Op; label: string }[] = [{ id: "mul", label: "A × B" }, { id: "add", label: "A + B" }, { id: "sub", label: "A − B" }, { id: "scalar", label: "k × A" }, { id: "transpose", label: "Aᵀ" }, { id: "power", label: "Aⁿ" }];
const parse = (s: string) => s.split(";").map((r) => r.split(","));
const ser = (g: string[][]) => g.map((r) => r.join(",")).join(";");
const resize = (g: string[][], rows: number, cols: number) => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => g[i]?.[j] ?? "0"));

function Grid({ name, g, onCell }: { name: string; g: string[][]; onCell: (i: number, j: number, v: string) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-1"><tbody>{g.map((row, i) => <tr key={i}>{row.map((v, j) => (
        <td key={j}><input aria-label={`${name} row ${i + 1} column ${j + 1}`} className="field !w-16 !px-2 !py-1.5 text-center tabular-nums" value={v} inputMode="decimal" onChange={(e) => onCell(i, j, e.target.value)} /></td>))}</tr>)}</tbody></table>
    </div>
  );
}
function Show({ m, testid }: { m: M; testid?: string }) {
  const dec = m.some((r) => r.some((x) => x.d !== 1n));
  return (
    <div className="overflow-x-auto">
      <table className="border-l-2 border-r-2 border-[var(--text)] font-mono text-sm" data-testid={testid}><tbody>{m.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j} className="px-3 py-1 text-right" title={dec ? String(Number(toNum(x).toPrecision(8))) : undefined}>{toStr(x)}</td>)}</tr>)}</tbody></table>
    </div>
  );
}

export default function MatrixCalculator() {
  const [s, set] = useUrlState({ op: "mul", a: "1,2;3,4", b: "5,6;7,8", k: "2", n: "3" });
  const op = (OPS.some((o) => o.id === s.op) ? s.op : "mul") as Op;
  const ga = parse(s.a), gb = parse(s.b);
  const needB = op === "mul" || op === "add" || op === "sub";
  const toQ = (g: string[][]): M | string => { const out: M = []; for (const r of g) { const row: Q[] = []; for (const c of r) { const v = parseQ(c === "" ? "0" : c); if (!v) return `Couldn't read "${c}". Use numbers, decimals or fractions like 3/4.`; row.push(v); } out.push(row); } return out; };
  const A = toQ(ga), B = toQ(gb), K = parseQ(s.k);
  const nPow = Math.floor(Number(s.n));
  let err: string | null = typeof A === "string" ? A : needB && typeof B === "string" ? B : null;
  let res: M | null = null; let work: string[][] | null = null;
  if (!err) {
    const a = A as M, b = B as M;
    if (op === "mul") { const r = multiply(a, b); if (!r) err = `A is ${dims(a).join(" × ")} and B is ${dims(b).join(" × ")}: the number of columns of A must equal the number of rows of B.`; else { res = r.c; work = r.work; } }
    else if (op === "add" || op === "sub") { res = addM(a, b, op === "add" ? 1 : -1); if (!res) err = "A and B must be the same size to add or subtract."; }
    else if (op === "scalar") { if (!K) err = "Enter the scalar k."; else res = scale(a, K); }
    else if (op === "transpose") res = transpose(a);
    else { if (dims(a)[0] !== dims(a)[1]) err = "A must be square to raise it to a power."; else if (!(nPow >= 0 && nPow <= 20)) err = "Enter a whole-number power from 0 to 20."; else res = power(a, nPow); }
  }
  const setCell = (which: "a" | "b", g: string[][], i: number, j: number, v: string) => { const c = g.map((r) => [...r]); c[i][j] = v.replace(/[,;]/g, ""); set(which, ser(c)); };
  const sizeSel = (which: "a" | "b", g: string[][]) => (
    <div className="flex items-center gap-2 text-sm">
      <select aria-label={`${which.toUpperCase()} rows`} className="field !w-auto !py-1.5" value={g.length} onChange={(e) => set(which, ser(resize(g, Number(e.target.value), g[0].length)))}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}</select>
      <span>×</span>
      <select aria-label={`${which.toUpperCase()} columns`} className="field !w-auto !py-1.5" value={g[0].length} onChange={(e) => set(which, ser(resize(g, g.length, Number(e.target.value))))}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}</select>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Matrix calculator">
          <Segmented label="Operation" value={op} onChange={(v) => set("op", v)} options={OPS} />
          <div>
            <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Matrix A</span>{sizeSel("a", ga)}</div>
            <Grid name="A" g={ga} onCell={(i, j, v) => setCell("a", ga, i, j, v)} />
          </div>
          {needB && <div>
            <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Matrix B</span>{sizeSel("b", gb)}</div>
            <Grid name="B" g={gb} onCell={(i, j, v) => setCell("b", gb, i, j, v)} />
          </div>}
          {op === "scalar" && <div className="max-w-[10rem]"><label htmlFor="k" className="label">Scalar k</label><input id="k" className="field" value={s.k} onChange={(e) => set("k", e.target.value)} /></div>}
          {op === "power" && <div className="max-w-[10rem]"><label htmlFor="n" className="label">Power n</label><input id="n" className="field" inputMode="numeric" value={s.n} onChange={(e) => set("n", e.target.value)} /></div>}
          <div className="flex flex-wrap gap-2 text-xs">
            {needB && <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => { set("a", s.b); set("b", s.a); }}>Swap A and B</button>}
            <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => { set("a", ser(ga.map((r) => r.map(() => "0")))); }}>Clear A</button>
          </div>
        </form>
        <ResultCard error={err} label={`Result (${OPS.find((o) => o.id === op)!.label})`} value={res ? <span data-testid="size">{dims(res).join(" × ")} matrix</span> : "–"}>
          {res && <>
            <div className="mt-3"><Show m={res} testid="out" /></div>
            {work && <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step (row × column)</summary>
              <ol className="mt-2 space-y-1 text-sm font-mono" data-testid="steps">
                {work.flatMap((row, i) => row.map((w, j) => <li key={`${i}-${j}`}>c<sub>{i + 1}{j + 1}</sub> = {w}</li>)).slice(0, 64)}
              </ol>
            </details>}
            {op !== "mul" && <p className="mt-3 text-sm muted">{op === "add" || op === "sub" ? "Each entry is A's entry " + (op === "add" ? "plus" : "minus") + " B's entry in the same position." : op === "scalar" ? `Each entry multiplied by ${s.k}.` : op === "transpose" ? "Rows become columns: entry (i, j) moves to (j, i)." : `A multiplied by itself ${nPow} times${nPow === 0 ? " (A⁰ is the identity matrix)" : ""}.`}</p>}
            <button type="button" className="btn-ghost mt-3 text-sm" onClick={() => set("a", ser(res!.map((r) => r.map(toStr))))}>Use result as A</button>
          </>}
        </ResultCard>
      </div>
    </div>
  );
}
