"use client";
import { ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { VARS, check, decimal, fmtEq, fmtQ, parseEquation, solveBySubstitution, type Eq } from "@/lib/substitution";
import { toNum } from "@/lib/rational";

const EXAMPLES: { label: string; n: "2" | "3"; e: string[] }[] = [
  { label: "2x + 3y = 12, x − y = 1", n: "2", e: ["2x + 3y = 12", "x - y = 1"] },
  { label: "y = 2x − 1, 3x + 2y = 12", n: "2", e: ["y = 2x - 1", "3x + 2y = 12"] },
  { label: "No solution", n: "2", e: ["2x + 4y = 8", "x + 2y = 5"] },
  { label: "3 variables", n: "3", e: ["x + y + z = 6", "2x - y + z = 3", "x + 2y - z = 2"] },
];

function Graph({ eqs, sol }: { eqs: Eq[]; sol: number[] | null }) {
  const cx = sol ? sol[0] : 0, cy = sol ? sol[1] : 0;
  const span = Math.max(10, Math.ceil((Math.max(Math.abs(cx), Math.abs(cy)) + 4) / 5) * 5);
  const S = 200, px = (x: number) => ((x + span) / (2 * span)) * S, py = (y: number) => S - ((y + span) / (2 * span)) * S;
  const colors = ["var(--color-brand-600)", "#d97706"];
  const lines = eqs.map((e) => {
    const a = toNum(e.a[0]), b = toNum(e.a[1]), c = toNum(e.c);
    if (b !== 0) return [-span, span].map((x) => [x, (c - a * x) / b]);
    if (a !== 0) return [[c / a, -span], [c / a, span]];
    return null;
  });
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto w-full max-w-xs rounded-xl border border-[var(--border)]" role="img" aria-label="Graph of both lines and their intersection point" data-testid="graph">
      <line x1={0} y1={py(0)} x2={S} y2={py(0)} stroke="currentColor" strokeOpacity={0.3} />
      <line x1={px(0)} y1={0} x2={px(0)} y2={S} stroke="currentColor" strokeOpacity={0.3} />
      <text x={S - 4} y={py(0) - 3} fontSize={8} textAnchor="end" fill="currentColor">x</text>
      <text x={px(0) + 3} y={9} fontSize={8} fill="currentColor">y</text>
      <text x={S - 4} y={S - 4} fontSize={7} textAnchor="end" fill="currentColor" opacity={0.7}>axes ±{span}</text>
      {lines.map((l, i) => l && <line key={i} x1={px(l[0][0])} y1={py(l[0][1])} x2={px(l[1][0])} y2={py(l[1][1])} stroke={colors[i]} strokeWidth={1.8} />)}
      {sol && <circle cx={px(cx)} cy={py(cy)} r={3.5} fill="currentColor" />}
    </svg>
  );
}

export default function SubstitutionCalculator() {
  const [s, set, setAll] = useUrlState({ n: "2", e1: "2x + 3y = 12", e2: "x - y = 1", e3: "x + 2y - z = 2" });
  const n = s.n === "3" ? 3 : 2;
  const raw = [s.e1, s.e2, s.e3].slice(0, n);
  const parsed = raw.map((t) => parseEquation(t, n));
  const perr = parsed.findIndex((p) => typeof p === "string");
  const eqs = perr < 0 ? (parsed as Eq[]) : [];
  const allZero = eqs.find((e) => e.a.every((k) => k.n === 0n));
  const err = perr >= 0 ? `Equation ${perr + 1}: ${parsed[perr]}` : allZero ? "Each equation needs at least one variable term." : null;
  const sol = err ? null : solveBySubstitution(eqs);
  const vals = sol?.kind === "unique" ? sol.values : null;
  const checks = vals ? check(eqs, vals) : [];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Substitution method calculator">
          <Segmented label="System size" value={n === 3 ? "3" : "2"} onChange={(v) => set("n", v)} options={[{ id: "2", label: "2 equations (x, y)" }, { id: "3", label: "3 equations (x, y, z)" }]} />
          {raw.map((t, i) => (
            <div key={i}>
              <label htmlFor={`e${i + 1}`} className="label">Equation {i + 1}</label>
              <input id={`e${i + 1}`} className="field font-mono" value={t} autoComplete="off" spellCheck={false} onChange={(e) => set(`e${i + 1}` as "e1", e.target.value)} />
            </div>
          ))}
          <p className="text-xs subtle">Type equations like 2x + 3y = 7, y = 2x − 1 or x/2 + 1/3y = 4. Fractions and decimals work; brackets don&apos;t.</p>
          <div>
            <span className="label">Examples</span>
            <div className="flex flex-wrap gap-2">{EXAMPLES.map((x) => (
              <button key={x.label} type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-semibold muted hover:text-[var(--text)]"
                onClick={() => setAll({ n: x.n, e1: x.e[0], e2: x.e[1], e3: x.e[2] ?? s.e3 })}>{x.label}</button>))}</div>
          </div>
        </form>
        <ResultCard error={err} label={sol?.kind === "unique" ? "Solution" : "Result"} value={!sol ? "–" : <span data-testid="sol">{sol.kind === "unique" ? vals!.map((v, i) => `${VARS[i]} = ${fmtQ(v)}`).join(", ") : sol.kind === "none" ? "No solution" : "Infinitely many solutions"}</span>}>
          {sol && <>
            <p className="mt-1 text-sm muted">{sol.kind === "unique" ? `One solution: the ${n === 2 ? "lines cross at one point" : "three planes meet at one point"}.` : sol.kind === "none" ? `The system is inconsistent: the ${n === 2 ? "lines are parallel" : "planes have no common point"}.` : `The equations are dependent: ${sol.free} can be any value.`}</p>
            {vals && <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              {vals.map((v, i) => <Stat key={i} k={`${VARS[i]} (decimal)`} v={decimal(v)} />)}
            </dl>}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step (substitution)</summary>
              <div className="mt-2 space-y-2 text-sm" data-testid="steps">
                <p className="font-mono">{eqs.map((e, i) => <span key={i} className="block">({i + 1}) {fmtEq(e)}</span>)}</p>
                {sol.steps.map((st, i) => <div key={i}><p className="font-semibold">{st.title}</p>{st.lines.map((l, j) => <p key={j} className="font-mono">{l}</p>)}</div>)}
                {vals && <div data-testid="check"><p className="font-semibold">Check</p>{checks.map((c, i) => <p key={i} className="font-mono">({i + 1}) {fmtQ(c.lhs)} = {fmtQ(c.rhs)} {c.ok ? "✓" : "✗"}</p>)}</div>}
              </div>
            </details>
          </>}
        </ResultCard>
      </div>
      {n === 2 && sol && <div>
        <h2 className="text-base font-semibold">Graph of the two lines</h2>
        <p className="mt-1 text-sm muted">Equation 1 in blue, equation 2 in orange{vals ? `; they cross at (${decimal(vals[0])}, ${decimal(vals[1])})` : ""}.</p>
        <div className="mt-3"><Graph eqs={eqs} sol={vals ? vals.map(toNum) : null} /></div>
      </div>}
    </div>
  );
}
