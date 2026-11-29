"use client";
import { Field, ResultCard, Segmented, Stat, downloadCsv } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { compile } from "@/lib/fnParse";
import { solve, type Method } from "@/lib/ode";

const r = (x: number, d = 6) => (Number.isFinite(x) ? String(Number(x.toFixed(d))) : "–");

export default function EulersMethodCalculator() {
  const [s, set] = useUrlState({ f: "x + y", x0: "0", y0: "1", h: "0.1", by: "end", xe: "1", n: "10", m: "euler", ex: "" });
  const method = (["euler", "heun", "rk4"].includes(s.m) ? s.m : "euler") as Method;
  const f = compile(s.f);
  const exact = s.ex.trim() ? compile(s.ex) : null;
  const x0 = Number(s.x0), y0 = Number(s.y0), h = Number(s.h), xe = Number(s.xe);
  const steps = s.by === "end" ? Math.round((xe - x0) / h) : Math.round(Number(s.n));
  const err = typeof f === "string" ? f : typeof exact === "string" ? `Exact solution: ${exact}` : !Number.isFinite(x0) || !Number.isFinite(y0) ? "Enter the initial point x₀ and y₀." : !(h !== 0 && Number.isFinite(h)) ? "Enter a non-zero step size h." : !(steps >= 1 && steps <= 2000) ? (s.by === "end" ? "The end x must be reached in 1 to 2,000 steps of size h (same direction as h)." : "Enter 1 to 2,000 steps.") : null;
  const res = !err && typeof f !== "string" ? solve(f, x0, y0, h, steps, method) : null;
  const cmp = !err && typeof f !== "string" ? (["euler", "heun", "rk4"] as Method[]).map((m) => ({ m, y: solve(f, x0, y0, h, steps, m).yEnd })) : [];
  const ex = exact && typeof exact !== "string" ? exact : null;
  const yTrue = ex && res ? ex(res.xEnd, 0) : NaN;
  const pts = res ? [...res.rows.map((q) => [q.x, q.y]), [res.xEnd, res.yEnd]] : [];
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]).filter(Number.isFinite);
  const W = 300, H = 160, minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const sx = (x: number) => 20 + ((x - minX) / (maxX - minX || 1)) * (W - 30), sy = (y: number) => H - 15 - ((y - minY) / (maxY - minY || 1)) * (H - 30);
  const names: Record<Method, string> = { euler: "Euler", heun: "Improved Euler (Heun)", rk4: "Runge–Kutta 4" };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Euler's method calculator">
          <div>
            <label htmlFor="f" className="label">dy/dx = f(x, y)</label>
            <input id="f" className="field font-mono" value={s.f} onChange={(e) => set("f", e.target.value)} spellCheck={false} autoComplete="off" />
            <p className="mt-1 text-xs subtle">e.g. x + y, 2x - 3y, y*cos(x), e^(-x) - y. Functions: sin cos tan exp ln sqrt abs; constants pi, e.</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Field id="x0" label="x₀" value={s.x0} onChange={(v) => set("x0", v)} />
            <Field id="y0" label="y₀ = y(x₀)" value={s.y0} onChange={(v) => set("y0", v)} />
            <Field id="h" label="Step size h" value={s.h} onChange={(v) => set("h", v)} />
          </div>
          <Segmented label="Stop at" value={s.by === "n" ? "n" : "end"} onChange={(v) => set("by", v)} options={[{ id: "end", label: "End value of x" }, { id: "n", label: "Number of steps" }]} />
          {s.by === "n" ? <Field id="n" label="Number of steps" value={s.n} onChange={(v) => set("n", v)} min={1} inputMode="numeric" /> : <Field id="xe" label="Find y at x =" value={s.xe} onChange={(v) => set("xe", v)} />}
          <Segmented label="Method" value={method} onChange={(v) => set("m", v)} options={[{ id: "euler", label: "Euler" }, { id: "heun", label: "Improved Euler" }, { id: "rk4", label: "RK4" }]} />
          <div>
            <label htmlFor="ex" className="label">Exact solution y(x), optional</label>
            <input id="ex" className="field font-mono" value={s.ex} onChange={(e) => set("ex", e.target.value)} placeholder="e.g. 2e^x - x - 1" spellCheck={false} />
            <p className="mt-1 text-xs subtle">To see the error of the approximation</p>
          </div>
        </form>
        <ResultCard error={err} label={res ? `y(${r(res.xEnd, 6)}) ≈` : "Result"} value={res ? <span data-testid="y">{r(res.yEnd)}</span> : "–"}>
          {res && <>
            <p className="mt-1 text-sm muted">{names[method]}, {steps} steps of h = {s.h} from ({s.x0}, {s.y0}).</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {cmp.map((c) => <Stat key={c.m} k={names[c.m]} v={<span data-testid={`y-${c.m}`}>{r(c.y)}</span>} />)}
              {Number.isFinite(yTrue) && <><Stat k="Exact value" v={<span data-testid="exact">{r(yTrue)}</span>} /><Stat k="Error (absolute / %)" v={<span data-testid="error">{r(Math.abs(yTrue - res.yEnd))} / {r(Math.abs((yTrue - res.yEnd) / yTrue) * 100, 3)}%</span>} /></>}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step (first steps)</summary>
              <ol className="mt-2 space-y-1 font-mono text-xs" data-testid="steps">
                {res.rows.slice(0, 5).map((q) => <li key={q.n}>{method === "euler" ? `y${q.n + 1} = y${q.n} + h·f(x${q.n}, y${q.n}) = ${r(q.y)} + ${s.h}·${r(q.slope)} = ${r(q.next)}` : `n=${q.n}: x=${r(q.x)}, y=${r(q.y)}, f=${r(q.slope)} → y${q.n + 1} = ${r(q.next)}`}</li>)}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {res && <>
        <div>
          <h2 className="text-base font-semibold">Approximate solution curve</h2>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full max-w-xl" role="img" aria-label="Graph of the approximate solution points" data-testid="graph">
            <line x1={20} y1={H - 15} x2={W - 10} y2={H - 15} stroke="currentColor" strokeOpacity={0.3} />
            <line x1={20} y1={10} x2={20} y2={H - 15} stroke="currentColor" strokeOpacity={0.3} />
            {ex && <polyline points={Array.from({ length: 61 }, (_, i) => { const x = minX + ((maxX - minX) * i) / 60; return `${sx(x)},${sy(ex(x, 0))}`; }).join(" ")} fill="none" stroke="#d97706" strokeWidth={1.5} strokeDasharray="4 3" />}
            <polyline points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(" ")} fill="none" stroke="var(--color-brand-600)" strokeWidth={2} />
            {pts.length <= 40 && pts.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={2.5} fill="var(--color-brand-600)" />)}
            <text x={22} y={H - 3} fontSize={8} fill="currentColor">x = {r(minX, 3)}</text>
            <text x={W - 10} y={H - 3} fontSize={8} textAnchor="end" fill="currentColor">x = {r(maxX, 3)}{ex ? " · dashed = exact" : ""}</text>
          </svg>
        </div>
        <div>
          <div className="flex items-center justify-between"><h2 className="text-base font-semibold">Table of steps</h2>
            <button type="button" className="btn-ghost text-sm" onClick={() => downloadCsv("eulers-method.csv", ["n", "x", "y", "f(x,y)", "next y"], res.rows.map((q) => [q.n, r(q.x, 10), r(q.y, 10), r(q.slope, 10), r(q.next, 10)]))}>Download CSV</button></div>
          <div className="mt-3 max-h-96 overflow-auto rounded-xl border border-[var(--border)]">
            <table className="w-full text-sm" data-testid="table">
              <thead className="sticky top-0 bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">n</th><th className="px-3">xₙ</th><th className="px-3">yₙ</th><th className="px-3">f(xₙ, yₙ)</th></tr></thead>
              <tbody>{[...res.rows, { n: res.rows.length, x: res.xEnd, y: res.yEnd, slope: NaN, next: NaN }].slice(0, 201).map((q) => <tr key={q.n} className="border-t border-[var(--border)]"><td className="px-3 py-1">{q.n}</td><td className="px-3">{r(q.x)}</td><td className="px-3">{r(q.y)}</td><td className="px-3">{r(q.slope)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </>}
    </div>
  );
}
