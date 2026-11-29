"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { MATERIALS, bags, blowIn, type Mat } from "@/lib/insulation";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const MATS = Object.keys(MATERIALS) as Mat[];

export default function BlowInInsulationCalculator() {
  const [s, set] = useUrlState({ u: "ft", am: "dims", l: "40", w: "25", area: "1000", mat: "fiberglass", rpi: "", tr: "49", ed: "3.5", em: "fiberglass", cov: "", price: "" });
  const m = s.u === "m", F = m ? 10.7639104 : 1; // sq ft per input unit²
  const area = (s.am === "area" ? Number(s.area) : Number(s.l) * Number(s.w)) * F;
  const cm = (inch: number) => (m ? ` (${Math.round(inch * 2.54 * 10) / 10} cm)` : "");
  const mat = (MATS.includes(s.mat as Mat) ? s.mat : "fiberglass") as Mat;
  const em = (MATS.includes(s.em as Mat) ? s.em : "fiberglass") as Mat;
  const rpi = Number(s.rpi) > 0 ? Number(s.rpi) : MATERIALS[mat].rPerIn;
  const ed = Number(s.ed) || 0, existingR = ed * MATERIALS[em].rPerIn;
  const tr = Number(s.tr), cov = Number(s.cov), price = Number(s.price);
  const err = !(area > 0) ? "Enter the attic floor area (length × width, or square feet)." : !(tr > 0 && tr <= 100) ? "Enter the target R-value (check ENERGY STAR's recommendation for your climate zone)." : null;
  const res = blowIn(area, tr, existingR, rpi);
  const nb = cov > 0 ? bags(area, cov) : NaN;
  const done = res.addR <= 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Blow-in insulation calculator">
          <Segmented label="Units" value={m ? "m" : "ft"} onChange={(u) => { if (u === s.u) return; const f = u === "m" ? 1 / 3.28083989501 : 3.28083989501, c = (x: string) => (x === "" ? "" : String(Math.round(Number(x) * f * 100) / 100)); set("u", u); set("l", c(s.l)); set("w", c(s.w)); set("area", s.area === "" ? "" : String(Math.round(Number(s.area) * f * f * 10) / 10)); }} options={[{ id: "ft", label: "Imperial (ft, in)" }, { id: "m", label: "Metric (m², cm)" }]} />
          <Segmented label="Attic area" value={s.am === "area" ? "area" : "dims"} onChange={(v) => set("am", v)} options={[{ id: "dims", label: "Length × width" }, { id: "area", label: "I know the sq ft" }]} />
          {s.am === "area" ? <Field id="area" label="Attic floor area" suffix={m ? "m²" : "sq ft"} value={s.area} onChange={(v) => set("area", v)} min={0} />
            : <div className="grid grid-cols-2 gap-3"><Field id="l" label="Length" suffix={m ? "m" : "ft"} value={s.l} onChange={(v) => set("l", v)} min={0} /><Field id="w" label="Width" suffix={m ? "m" : "ft"} value={s.w} onChange={(v) => set("w", v)} min={0} /></div>}
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="em" className="label">Existing insulation</label><select id="em" className="field" value={em} onChange={(e) => set("em", e.target.value)}>{MATS.map((m) => <option key={m} value={m}>{MATERIALS[m].label}</option>)}</select></div>
            <Field id="ed" label="Existing depth" suffix="in" value={s.ed} onChange={(v) => set("ed", v)} min={0} hint="0 if none; measure settled depth" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id="tr" label="Target R-value" value={s.tr} onChange={(v) => set("tr", v)} min={0} hint="e.g. R-38, R-49, R-60 by climate" />
            <div><label htmlFor="mat" className="label">Material to blow in</label><select id="mat" className="field" value={mat} onChange={(e) => { set("mat", e.target.value); set("rpi", ""); }}>{MATS.map((m) => <option key={m} value={m}>{MATERIALS[m].label}</option>)}</select></div>
            <Field id="rpi" label="R per inch (optional)" value={s.rpi} onChange={(v) => set("rpi", v)} min={0} hint={`Default ${MATERIALS[mat].rPerIn}; use the bag label`} />
            <Field id="cov" label="Bag coverage at target R" suffix="sq ft" value={s.cov} onChange={(v) => set("cov", v)} min={0} hint="From the bag's coverage chart" />
            <Field id="price" label="Price per bag (optional)" prefix="$" value={s.price} onChange={(v) => set("price", v)} min={0} />
          </div>
        </form>
        <ResultCard error={err} label={done ? "No more insulation needed" : "Depth to blow in"} value={err ? "–" : <span data-testid="depth">{done ? `Already R-${r(existingR, 0)}` : `${r(res.depthIn)} in${cm(res.depthIn)}`}</span>}>
          {!err && !done && <>
            <p className="mt-1 text-sm muted">Adds R-{r(res.addR, 0)} on top of about R-{r(existingR, 0)} already there, at R-{rpi} per inch.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Attic area" v={<span data-testid="area">{r(area, 0)} sq ft{m ? ` (${r(area / F, 1)} m²)` : ""}</span>} />
              <Stat k="Total settled depth" v={`${r(ed + res.depthIn)} in`} />
              <Stat k="Volume to blow" v={<span data-testid="vol">{r(res.cuft, 0)} cu ft ({m ? `${r(res.cuft * 0.0283168, 1)} m³` : `${r(res.cuyd)} cu yd`})</span>} />
              <Stat k="Existing R-value (estimate)" v={`R-${r(existingR, 0)}`} />
              {Number.isFinite(nb) && <Stat k="Bags needed" v={<span data-testid="bags">{nb}</span>} />}
              {Number.isFinite(nb) && price > 0 && <Stat k="Material cost" v={<span data-testid="cost">${r(nb * price, 2)}</span>} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Existing R ≈ {ed} in × {MATERIALS[em].rPerIn} per inch = <span className="whitespace-nowrap">R-{r(existingR, 1)}</span></li>
                <li>R to add = {tr} − {r(existingR, 1)} = <span className="whitespace-nowrap">R-{r(res.addR, 1)}</span></li>
                <li>Depth = {r(res.addR, 1)} ÷ {rpi} per inch = {r(res.depthIn, 2)} in</li>
                <li>Volume = {r(area, 0)} sq ft × {r(res.depthIn / 12, 3)} ft = {r(res.cuft, 0)} cu ft</li>
                {Number.isFinite(nb) && <li>Bags = {r(area, 0)} ÷ {cov} sq ft per bag = {r(area / cov, 2)} → {nb}</li>}
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">Bag charts list the minimum settled thickness and bags per 1,000 sq ft for each R-value; they take priority over per-inch averages. Keep insulation clear of recessed lights and chimneys unless rated for contact, and don&apos;t block soffit vents.</p>
          </>}
        </ResultCard>
      </div>
      {!err && <div>
        <h2 className="text-base font-semibold">Depth to add for common targets</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Target</th>{MATS.map((m) => <th key={m} className="px-3">{MATERIALS[m].label.replace("Loose-fill ", "").replace(" (mineral)", "")}</th>)}</tr></thead>
            <tbody>{[30, 38, 49, 60].map((t) => <tr key={t} className={`border-t border-[var(--border)] ${t === tr ? "font-semibold" : ""}`}><td className="px-3 py-1">R-{t}</td>{MATS.map((m) => <td key={m} className="px-3">{r(Math.max(0, t - existingR) / MATERIALS[m].rPerIn)} in</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Inches to add on top of your existing R-{r(existingR, 0)}, using typical R per inch: fiberglass 2.5, cellulose 3.7, rock wool 2.8.</p>
      </div>}
    </div>
  );
}
