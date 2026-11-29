"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";

const r = (x: number, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : "–");
const int = (v: string) => Math.max(0, Math.floor(Number(v) || 0));

export default function KdCalculator() {
  const [s, set] = useUrlState({ k: "40", d: "20", a: "10", m: "", w: "", l: "", kda: "full", t: "2.5", pk: "", pd: "" });
  const K = int(s.k), D = int(s.d), A = int(s.a), M = int(s.m), W = int(s.w), Lo = int(s.l);
  const kdaHalf = s.kda === "half";
  const err = s.k === "" ? "Enter your kills." : s.d === "" ? "Enter your deaths (0 is fine)." : null;
  const kd = D > 0 ? K / D : NaN, kda = D > 0 ? (K + (kdaHalf ? A / 2 : A)) / D : NaN;
  const T = Number(s.t);
  const needNoDeath = D > 0 && T > 0 ? Math.max(0, Math.ceil(T * D - K - 1e-9)) : NaN;
  const pk = Number(s.pk), pd = Number(s.pd);
  // matches needed averaging pk kills and pd deaths per match: (K + n·pk) / (D + n·pd) ≥ T
  const matches = T > 0 && pk > 0 && pd >= 0 && pk > T * pd ? Math.max(0, Math.ceil((T * D - K) / (pk - T * pd) - 1e-9)) : NaN;
  const targets = [0.5, 1, 1.5, 2, 3, 5];
  const kdText = D === 0 ? (K > 0 ? `${K}.00 (no deaths)` : "0.00") : r(kd);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="K/D ratio calculator">
          <div className="grid grid-cols-3 gap-3">
            <Field id="k" label="Kills" value={s.k} onChange={(v) => set("k", v)} min={0} inputMode="numeric" />
            <Field id="d" label="Deaths" value={s.d} onChange={(v) => set("d", v)} min={0} inputMode="numeric" />
            <Field id="a" label="Assists" value={s.a} onChange={(v) => set("a", v)} min={0} inputMode="numeric" />
          </div>
          <Segmented label="KDA formula" value={kdaHalf ? "half" : "full"} onChange={(v) => set("kda", v)} options={[{ id: "full", label: "(K + A) ÷ D" }, { id: "half", label: "(K + A/2) ÷ D" }]} />
          <div className="grid grid-cols-3 gap-3">
            <Field id="m" label="Matches (optional)" value={s.m} onChange={(v) => set("m", v)} min={0} inputMode="numeric" />
            <Field id="w" label="Wins (optional)" value={s.w} onChange={(v) => set("w", v)} min={0} inputMode="numeric" />
            <Field id="l" label="Losses (optional)" value={s.l} onChange={(v) => set("l", v)} min={0} inputMode="numeric" />
          </div>
          <fieldset className="grid grid-cols-3 gap-3">
            <legend className="label">Reach a target K/D</legend>
            <Field id="t" label="Target K/D" value={s.t} onChange={(v) => set("t", v)} min={0} />
            <Field id="pk" label="Kills per match" value={s.pk} onChange={(v) => set("pk", v)} min={0} hint="Your usual" />
            <Field id="pd" label="Deaths per match" value={s.pd} onChange={(v) => set("pd", v)} min={0} />
          </fieldset>
        </form>
        <ResultCard error={err} label="K/D ratio" value={err ? "–" : <span data-testid="kd">{kdText}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{D === 0 ? "With zero deaths the ratio is undefined; games usually show your kill count." : `${K} kills ÷ ${D} deaths: ${kd >= 1 ? `you get ${r(kd)} kills for every death` : `you die ${r(1 / kd)} times for every kill`}.`}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k={`KDA ${kdaHalf ? "(K + A/2) ÷ D" : "(K + A) ÷ D"}`} v={<span data-testid="kda">{D > 0 ? r(kda) : "–"}</span>} />
              <Stat k="Kills minus deaths" v={`${K - D > 0 ? "+" : ""}${K - D}`} />
              <Stat k="Share of fights won" v={K + D > 0 ? `${r((K / (K + D)) * 100, 1)}%` : "–"} />
              {M > 0 && <Stat k="Kills per match" v={<span data-testid="kpm">{r(K / M)}</span>} />}
              {M > 0 && <Stat k="Deaths per match" v={r(D / M)} />}
              {M > 0 && W > 0 && M > W && <Stat k="Battle royale K/D (kills ÷ matches lost)" v={<span data-testid="brkd">{r(K / (M - W))}</span>} />}
              {W + Lo > 0 && <Stat k="Win rate / W-L ratio" v={<span data-testid="wl">{r((W / (W + Lo)) * 100, 1)}% · {Lo > 0 ? r(W / Lo) : "–"}</span>} />}
              {T > 0 && D > 0 && <Stat k={`Kills in a row to reach ${T}`} v={<span data-testid="need">{kd >= T ? "Already there" : `${needNoDeath} without dying`}</span>} />}
              {Number.isFinite(matches) && <Stat k={`Matches to reach ${T}`} v={<span data-testid="matches">{matches === 0 ? "Already there" : `${matches} at ${pk}/${pd}`}</span>} />}
              {T > 0 && pk > 0 && !(pk > T * pd) && <Stat k={`Matches to reach ${T}`} v="Never at that pace (per-match K/D is below target)" />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>K/D = kills ÷ deaths = {K} ÷ {D} = {D > 0 ? r(kd, 4) : "undefined"}</li>
                <li>KDA = ({K} + {kdaHalf ? `${A}/2` : A}) ÷ {D} = {D > 0 ? r(kda, 4) : "undefined"}</li>
                {T > 0 && D > 0 && kd < T && <li>Kills needed without dying: {T} × {D} − {K} = {r(T * D - K, 2)} → {needNoDeath}</li>}
                {Number.isFinite(matches) && matches > 0 && <li>Matches: ({T} × {D} − {K}) ÷ ({pk} − {T} × {pd}) = {r((T * D - K) / (pk - T * pd), 2)} → {matches}</li>}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {!err && D > 0 && pk > 0 && <div>
        <h2 className="text-base font-semibold">K/D projection: next 20 matches at {pk} kills and {pd} deaths</h2>
        <svg viewBox="0 0 300 120" className="mt-3 w-full max-w-xl" role="img" aria-label="Line chart of projected K/D over the next 20 matches" data-testid="projection">
          {(() => {
            const pts = Array.from({ length: 21 }, (_, i) => (K + i * pk) / Math.max(1, D + i * pd));
            const hi = Math.max(...pts, T || 0) * 1.1, lo = Math.min(...pts, T || pts[0]) * 0.9;
            const x = (i: number) => 20 + i * 13.5, y = (v: number) => 100 - ((v - lo) / (hi - lo || 1)) * 90;
            return <>
              {T > 0 && <><line x1={20} x2={290} y1={y(T)} y2={y(T)} stroke="#d97706" strokeDasharray="4 3" /><text x={290} y={y(T) - 3} fontSize={8} textAnchor="end" fill="currentColor">target {T}</text></>}
              <polyline points={pts.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="var(--color-brand-600)" strokeWidth={2} />
              <text x={20} y={115} fontSize={8} fill="currentColor">now {r(pts[0])}</text>
              <text x={290} y={115} fontSize={8} textAnchor="end" fill="currentColor">after 20: {r(pts[20])}</text>
            </>;
          })()}
        </svg>
      </div>}
      {!err && D > 0 && <div>
        <h2 className="text-base font-semibold">Kills needed (without dying) for each K/D</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="targets">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Target K/D</th><th className="px-3">Total kills needed</th><th className="px-3">More kills</th></tr></thead>
            <tbody>{targets.map((t) => { const need = Math.ceil(t * D - 1e-9); return <tr key={t} className="border-t border-[var(--border)]"><td className="px-3 py-1">{t.toFixed(1)}</td><td className="px-3">{need}</td><td className="px-3">{Math.max(0, need - K)}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
