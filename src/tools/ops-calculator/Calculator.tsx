"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { SCALE, fmt3, grade, ops, opsPlus } from "@/lib/ops";

const int = (v: string) => Math.max(0, Math.floor(Number(v) || 0));

export default function OpsCalculator() {
  const [s, set] = useUrlState({ m: "stats", ab: "500", h: "150", d2: "30", d3: "5", hr: "25", bb: "60", hbp: "5", sf: "5", obp: "", slg: "", lobp: "", lslg: "" });
  const direct = s.m === "direct";
  const line = { ab: int(s.ab), h: int(s.h), d2: int(s.d2), d3: int(s.d3), hr: int(s.hr), bb: int(s.bb), hbp: int(s.hbp), sf: int(s.sf) };
  const o = ops(line);
  const obp = direct ? Number(s.obp) : o.obp, slg = direct ? Number(s.slg) : o.slg;
  const err = direct ? (!(obp >= 0 && obp <= 1) ? "Enter on-base percentage as a decimal, e.g. .350." : !(slg >= 0 && slg <= 4) ? "Enter slugging percentage as a decimal, e.g. .450." : null)
    : !(line.ab > 0) ? "Enter at-bats." : line.h > line.ab ? "Hits can't be more than at-bats." : line.d2 + line.d3 + line.hr > line.h ? "Doubles + triples + home runs can't be more than total hits." : null;
  const v = obp + slg;
  const lo = Number(s.lobp), ls = Number(s.lslg);
  const plus = lo > 0 && ls > 0 ? opsPlus(obp, slg, lo, ls) : NaN;
  const box = (id: keyof typeof s, label: string, hint?: string) => <Field id={id} label={label} value={s[id]} onChange={(x) => set(id, x)} min={0} inputMode="numeric" hint={hint} />;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="OPS calculator">
          <Segmented label="Enter" value={direct ? "direct" : "stats"} onChange={(x) => set("m", x)} options={[{ id: "stats", label: "Batting stats" }, { id: "direct", label: "OBP and SLG" }]} />
          {direct ? <div className="grid grid-cols-2 gap-3">
            <Field id="obp" label="On-base percentage (OBP)" value={s.obp} onChange={(x) => set("obp", x)} min={0} hint="e.g. 0.350" />
            <Field id="slg" label="Slugging percentage (SLG)" value={s.slg} onChange={(x) => set("slg", x)} min={0} hint="e.g. 0.450" />
          </div> : <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {box("ab", "At-bats (AB)")}{box("h", "Hits (H)")}{box("d2", "Doubles (2B)")}{box("d3", "Triples (3B)")}
            {box("hr", "Home runs (HR)")}{box("bb", "Walks (BB)")}{box("hbp", "Hit by pitch")}{box("sf", "Sac flies (SF)")}
          </div>}
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">League averages for OPS+ (optional)</legend>
            <Field id="lobp" label="League OBP" value={s.lobp} onChange={(x) => set("lobp", x)} min={0} hint="e.g. 0.320" />
            <Field id="lslg" label="League SLG" value={s.lslg} onChange={(x) => set("lslg", x)} min={0} hint="e.g. 0.410" />
          </fieldset>
        </form>
        <ResultCard error={err} label="OPS (on-base plus slugging)" value={err ? "–" : <span data-testid="ops">{fmt3(v)}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">Bill James scale: <strong data-testid="grade">{grade(v)}</strong>.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="On-base % (OBP)" v={<span data-testid="obp">{fmt3(obp)}</span>} />
              <Stat k="Slugging % (SLG)" v={<span data-testid="slg">{fmt3(slg)}</span>} />
              {!direct && <>
                <Stat k="Batting average (AVG)" v={<span data-testid="avg">{fmt3(o.avg)}</span>} />
                <Stat k="Total bases (TB)" v={<span data-testid="tb">{o.tb}</span>} />
                <Stat k="Isolated power (ISO)" v={fmt3(o.iso)} />
                <Stat k="Slash line" v={`${fmt3(o.avg)}/${fmt3(obp)}/${fmt3(slg)}`} />
              </>}
              {Number.isFinite(plus) && <Stat k="OPS+ (no park adjustment)" v={<span data-testid="plus">{Math.round(plus)}</span>} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {!direct && <>
                  <li>Singles = H − 2B − 3B − HR = {line.h} − {line.d2} − {line.d3} − {line.hr} = {o.singles}</li>
                  <li>TB = 1B + 2×2B + 3×3B + 4×HR = {o.singles} + {2 * line.d2} + {3 * line.d3} + {4 * line.hr} = {o.tb}</li>
                  <li>OBP = (H + BB + HBP) ÷ (AB + BB + HBP + SF) = {line.h + line.bb + line.hbp} ÷ {o.pa} = {fmt3(obp)}</li>
                  <li>SLG = TB ÷ AB = {o.tb} ÷ {line.ab} = {fmt3(slg)}</li>
                </>}
                <li>OPS = OBP + SLG = {fmt3(obp)} + {fmt3(slg)} = <strong>{fmt3(v)}</strong></li>
                {Number.isFinite(plus) && <li>OPS+ = 100 × ({fmt3(obp)} ÷ {fmt3(lo)} + {fmt3(slg)} ÷ {fmt3(ls)} − 1) = {Math.round(plus)}</li>}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">What is a good OPS? (Bill James scale)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="scale">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Category</th><th className="px-3">OPS</th></tr></thead>
            <tbody>{SCALE.map((x, i) => { const hi = i === 0 ? null : SCALE[i - 1].min - 0.0001; const on = !err && grade(v) === x.label; return <tr key={x.label} className={`border-t border-[var(--border)] ${on ? "font-semibold" : ""}`}><td className="px-3 py-1">{x.label}</td><td className="px-3">{i === 0 ? ".9000 and up" : x.min === -Infinity ? `below ${SCALE[i - 1].min.toFixed(4).replace(/^0/, "")}` : `${x.min.toFixed(4).replace(/^0/, "")} – ${hi!.toFixed(4).replace(/^0/, "")}`}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
