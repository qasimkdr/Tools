"use client";
import { ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { measures, pTwoSided, Z } from "@/lib/oddsRisk";

const f = (x: number, d = 3) => (Number.isFinite(x) ? String(Number(x.toFixed(d))) : "–");
const pv = (p: number) => (p < 0.0001 ? "< 0.0001" : f(p, 4));

export default function OddsRiskCalculator() {
  const [s, set] = useUrlState({ a: "20", b: "80", c: "10", d: "90", conf: "95", ex: "Exposed", un: "Unexposed" });
  const a = Number(s.a), b = Number(s.b), c = Number(s.c), d = Number(s.d);
  const conf = (s.conf === "90" ? 90 : s.conf === "99" ? 99 : 95) as keyof typeof Z;
  const ok = [a, b, c, d].every((x) => Number.isInteger(x) && x >= 0);
  const err = !ok ? "Enter whole-number counts (0 or more) in all four cells." : a + b === 0 || c + d === 0 ? "Each group needs at least one person." : a + c === 0 || b + d === 0 ? "Each outcome column needs at least one count." : null;
  const m = err ? null : measures(a, b, c, d, conf);
  const cell = (id: "a" | "b" | "c" | "d", label: string) => <td className="p-1"><input aria-label={label} type="number" min={0} step={1} inputMode="numeric" className="field !w-[4.5rem] !px-2 text-center tabular-nums sm:!w-24" value={s[id]} onChange={(e) => set(id, e.target.value)} /></td>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Odds ratio and relative risk calculator">
          <div className="overflow-x-auto">
            <span className="label">2 × 2 table (counts)</span>
            <table className="text-sm" data-testid="table2x2">
              <thead><tr><th></th><th className="px-2 text-center">Outcome yes</th><th className="px-2 text-center">Outcome no</th><th className="px-2 text-center subtle">Total</th></tr></thead>
              <tbody>
                <tr><th className="pr-2 text-left"><input aria-label="Exposed group name" className="field !py-1 !px-2 !text-xs w-24 sm:w-40" value={s.ex} onChange={(e) => set("ex", e.target.value)} /></th>{cell("a", "Exposed with outcome (a)")}{cell("b", "Exposed without outcome (b)")}<td className="px-2 text-center subtle">{(a || 0) + (b || 0)}</td></tr>
                <tr><th className="pr-2 text-left"><input aria-label="Unexposed group name" className="field !py-1 !px-2 !text-xs w-24 sm:w-40" value={s.un} onChange={(e) => set("un", e.target.value)} /></th>{cell("c", "Unexposed with outcome (c)")}{cell("d", "Unexposed without outcome (d)")}<td className="px-2 text-center subtle">{(c || 0) + (d || 0)}</td></tr>
              </tbody>
            </table>
          </div>
          <Segmented label="Confidence level" value={String(conf)} onChange={(v) => set("conf", v)} options={[{ id: "90", label: "90%" }, { id: "95", label: "95%" }, { id: "99", label: "99%" }]} />
          <p className="text-xs subtle">Rows are groups (exposed/treated vs unexposed/control); columns are the outcome (event yes/no).</p>
        </form>
        <ResultCard error={err} label="Odds ratio (OR)" value={m ? <span data-testid="or">{f(m.or)}</span> : "–"}>
          {m && <>
            <p className="mt-1 text-sm muted">{conf}% CI {f(m.orCi[0])} to {f(m.orCi[1])} · {m.orCi[0] > 1 || m.orCi[1] < 1 ? "the interval excludes 1 (statistically significant at this level)" : "the interval includes 1 (not statistically significant)"}.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Relative risk (RR)" v={<span data-testid="rr">{f(m.rr)}</span>} />
              <Stat k={`RR ${conf}% CI`} v={<span data-testid="rrci">{f(m.rrCi[0])} – {f(m.rrCi[1])}</span>} />
              <Stat k="Risk in exposed / unexposed" v={`${f(m.r1 * 100, 2)}% / ${f(m.r0 * 100, 2)}%`} />
              <Stat k="Absolute risk difference" v={<span data-testid="ard">{f(m.ard * 100, 2)} points</span>} />
              <Stat k={m.ard < 0 ? "Number needed to treat (NNT)" : "Number needed to harm (NNH)"} v={<span data-testid="nnt">{Number.isFinite(m.nnt) ? f(m.nnt, 1) : "–"}</span>} />
              <Stat k={m.rrr < 0 ? "Relative risk increase" : "Relative risk reduction"} v={`${f(Math.abs(m.rrr) * 100, 1)}%`} />
              <Stat k="p-value (OR, z-test)" v={<span data-testid="p">{pv(pTwoSided(m.zOr))}</span>} />
              <Stat k="Odds exposed / unexposed" v={`${f(m.odds1)} / ${f(m.odds0)}`} />
            </dl>
            {m.corrected && <p className="mt-2 text-xs text-amber-700" data-testid="corr">A cell is zero, so 0.5 was added to every cell (Haldane–Anscombe correction).</p>}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>OR = (a × d) ÷ (b × c) = ({a} × {d}) ÷ ({b} × {c}) = {f(m.or, 4)}</li>
                <li>SE(ln OR) = √(1/a + 1/b + 1/c + 1/d); CI = exp(ln OR ± {Z[conf].toFixed(3)} × SE) = {f(m.orCi[0])} to {f(m.orCi[1])}</li>
                <li>RR = [a ÷ (a + b)] ÷ [c ÷ (c + d)] = {f(m.r1, 4)} ÷ {f(m.r0, 4)} = {f(m.rr, 4)}</li>
                <li>Risk difference = {f(m.r1, 4)} − {f(m.r0, 4)} = {f(m.ard, 4)}; NNT/NNH = 1 ÷ |difference| = {Number.isFinite(m.nnt) ? f(m.nnt, 2) : "–"}</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
    </div>
  );
}
