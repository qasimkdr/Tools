"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { CA_PER_FC, CDC_HYPER, CYA_PER_FC_DICHLOR, L_PER_GAL, PRODUCTS, breakpointRise, dose, poolGallons, type ProductId, type Shape } from "@/lib/poolShock";

const KEYS = Object.keys(PRODUCTS) as ProductId[];
const n = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");

export default function PoolShockCalculator() {
  const [s, set] = useUrlState({ vm: "known", gal: "15000", sh: "rect", l: "32", w: "16", dep: "4.5", goal: "raise", fc: "1", tgt: "10", tc: "", cya: "", hyp: "20", p: "cal65", pct: "" });
  const vm = (["known", "rect", "round", "oval"].includes(s.vm) ? s.vm : "known") as "known" | Shape;
  const gal = vm === "known" ? Number(s.gal) : poolGallons(vm, Number(s.l), Number(s.w), Number(s.dep));
  const fc = Number(s.fc) || 0, tc = Number(s.tc), cya = Number(s.cya);
  const prod = (KEYS.includes(s.p as ProductId) ? s.p : "cal65") as ProductId;
  const P = PRODUCTS[prod];
  const pct = Number(s.pct) > 0 && Number(s.pct) <= 100 ? Number(s.pct) : P.pct;
  const goal = s.goal === "breakpoint" ? "breakpoint" : s.goal === "cdc" ? "cdc" : "raise";
  const hyper = CDC_HYPER.find((h) => String(h.ppm) === s.hyp) ?? CDC_HYPER[0];
  const cc = s.tc !== "" ? Math.max(0, tc - fc) : NaN;
  const rise = goal === "raise" ? Number(s.tgt) - fc : goal === "breakpoint" ? breakpointRise(tc, fc) : hyper.ppm - fc;
  const err = !(gal > 0 && gal < 5e6) ? "Enter the pool volume or its dimensions." : s.fc === "" || fc < 0 ? "Enter your current free chlorine (FC) reading in ppm (0 if none)."
    : goal === "breakpoint" && !(s.tc !== "" && tc >= fc) ? "Enter total chlorine (TC) from your test kit; it must be at least the free chlorine reading."
    : goal === "breakpoint" && cc === 0 ? "No combined chlorine (TC = FC): breakpoint shock isn't needed. Choose 'Raise to a target' for routine shocking."
    : goal === "raise" && !(Number(s.tgt) > fc) ? "Set a target free chlorine above your current reading."
    : !(rise > 0 && rise <= 100) ? "The chlorine rise must be between 0 and 100 ppm." : null;
  const d = err ? null : dose(gal, rise, P.form, pct);
  const solid = P.form === "solid";
  const big = solid ? (d && d.lb >= 1 ? `${n(d.lb, 2)} lb` : `${n(d?.oz ?? NaN, 1)} oz`) : (d && d.gal >= 1 ? `${n(d.gal, 2)} gal` : `${n(d?.floz ?? NaN, 1)} fl oz`);
  const target = fc + (rise > 0 ? rise : 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Pool shock calculator">
          <Segmented label="Pool volume" value={vm} onChange={(v) => set("vm", v)} options={[{ id: "known", label: "I know it" }, { id: "rect", label: "Rectangle" }, { id: "round", label: "Round" }, { id: "oval", label: "Oval" }]} />
          {vm === "known" ? <Field id="gal" label="Pool volume" suffix="gal" value={s.gal} onChange={(v) => set("gal", v)} min={0} hint="US gallons" />
            : <div className="grid grid-cols-3 gap-3">
              <Field id="l" label={vm === "round" ? "Diameter" : "Length"} suffix="ft" value={s.l} onChange={(v) => set("l", v)} min={0} />
              {vm !== "round" && <Field id="w" label="Width" suffix="ft" value={s.w} onChange={(v) => set("w", v)} min={0} />}
              <Field id="dep" label="Average depth" suffix="ft" value={s.dep} onChange={(v) => set("dep", v)} min={0} hint="(shallow + deep) ÷ 2" />
            </div>}
          <Segmented label="Goal" value={goal} onChange={(v) => set("goal", v)} options={[{ id: "raise", label: "Raise to a target" }, { id: "breakpoint", label: "Breakpoint (cloudy / smelly)" }, { id: "cdc", label: "CDC hyperchlorination" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="fc" label="Current free chlorine (FC)" suffix="ppm" value={s.fc} onChange={(v) => set("fc", v)} min={0} />
            {goal === "raise" && <Field id="tgt" label="Target free chlorine" suffix="ppm" value={s.tgt} onChange={(v) => set("tgt", v)} min={0} hint="Routine shock is often about 10 ppm" />}
            {goal === "breakpoint" && <Field id="tc" label="Total chlorine (TC)" suffix="ppm" value={s.tc} onChange={(v) => set("tc", v)} min={0} hint="Combined = TC − FC" />}
            {goal === "cdc" && <div>
              <label htmlFor="hyp" className="label">CDC option</label>
              <select id="hyp" className="field" value={String(hyper.ppm)} onChange={(e) => set("hyp", e.target.value)}>{CDC_HYPER.map((h) => <option key={h.ppm} value={h.ppm}>{h.ppm} ppm for {h.hours} hours</option>)}</select>
            </div>}
            <Field id="cya" label="Cyanuric acid (optional)" suffix="ppm" value={s.cya} onChange={(v) => set("cya", v)} min={0} hint="Stabilizer" />
          </div>
          <div>
            <label htmlFor="p" className="label">Shock product</label>
            <select id="p" className="field text-sm sm:text-base" value={prod} onChange={(e) => { set("p", e.target.value); set("pct", ""); }}>{KEYS.map((k) => <option key={k} value={k}>{PRODUCTS[k].label}</option>)}</select>
          </div>
          <Field id="pct" label="Available chlorine on the label (optional)" suffix="%" value={s.pct} onChange={(v) => set("pct", v)} min={0} hint={`Default ${P.pct}%; ${solid ? "by weight" : "for liquids, the % on the jug"}`} />
        </form>
        <ResultCard error={err} label={`${P.label.split(" (")[0]} to add`} value={d ? <span data-testid="dose">{big}</span> : "–"}>
          {d && <>
            <p className="mt-1 text-sm muted">Raises free chlorine by {n(rise)} ppm, from {n(fc)} to about {n(target)} ppm, in {Math.round(gal).toLocaleString("en-US")} gallons.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {solid ? <>
                <Stat k="Ounces (weight)" v={<span data-testid="oz">{n(d.oz)} oz</span>} />
                <Stat k="Pounds" v={`${n(d.lb, 2)} lb`} />
                <Stat k="Metric" v={`${n(d.grams, 0)} g (${n(d.kg, 2)} kg)`} />
                <Stat k="1-lb bags (round up)" v={`${Math.max(1, Math.ceil(d.lb - 1e-9))}`} />
              </> : <>
                <Stat k="Fluid ounces" v={<span data-testid="floz">{n(d.floz)} fl oz</span>} />
                <Stat k="Gallons" v={`${n(d.gal, 2)} gal`} />
                <Stat k="Quarts" v={`${n(d.gal * 4, 1)} qt`} />
                <Stat k="Liters" v={`${n(d.liters, 2)} L`} />
              </>}
              <Stat k="Pool volume" v={`${Math.round(gal).toLocaleString("en-US")} gal (${Math.round(gal * L_PER_GAL).toLocaleString("en-US")} L)`} />
              {prod.startsWith("cal") && <Stat k="Calcium hardness added" v={`+${n(rise * CA_PER_FC)} ppm`} />}
              {prod === "dichlor" && <Stat k="Cyanuric acid added" v={<span data-testid="cya">+{n(rise * CYA_PER_FC_DICHLOR)} ppm</span>} />}
              {goal === "breakpoint" && <Stat k="Combined chlorine" v={`${n(cc)} ppm × 10 = ${n(rise)} ppm`} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {vm !== "known" && <li>Volume: {vm === "rect" ? `${s.l} × ${s.w}` : vm === "round" ? `π/4 × ${s.l}²` : `π/4 × ${s.l} × ${s.w}`} × {s.dep} ft × 7.48 gal/ft³ = {Math.round(gal).toLocaleString("en-US")} gal</li>}
                <li>Rise needed: {goal === "raise" ? `${s.tgt} − ${n(fc)}` : goal === "breakpoint" ? `10 × (${n(tc)} − ${n(fc)})` : `${hyper.ppm} − ${n(fc)}`} = {n(rise)} ppm</li>
                <li>Chlorine needed: {Math.round(gal).toLocaleString("en-US")} gal × 3.785 L × {n(rise)} mg/L = {n(gal * L_PER_GAL * rise / 1000, 0)} g of available chlorine</li>
                <li>Product: {n(gal * L_PER_GAL * rise / 1000, 0)} g ÷ {pct}% = {solid ? `${n(d.grams, 0)} g = ${n(d.oz)} oz` : `${n(d.ml, 0)} mL = ${n(d.floz)} fl oz`}</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {!err && <>
        {goal === "cdc" && <div className="rounded-xl border border-[var(--border)] p-4 text-sm" data-testid="cdcnote">
          <h2 className="text-base font-semibold">CDC diarrheal-incident steps</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Close the pool to swimmers. If cyanuric acid is above 15 ppm, partially drain and refill with fresh water first{cya > 15 ? ` (yours is ${cya} ppm)` : ""}.</li>
            <li>Raise free chlorine to {hyper.ppm} ppm and hold it for {hyper.hours} hours at pH 7.5 or lower (CDC options: 20 ppm for 28 h, 30 ppm for 18 h, 40 ppm for 8.5 h).</li>
            <li>Use a test kit that can read these high levels, then bring chlorine back to normal before reopening.</li>
          </ol>
        </div>}
        {cya > 0 && goal !== "cdc" && <p className="text-sm muted">With {cya} ppm of cyanuric acid, chlorine works more slowly; stabilized pools generally need a higher free chlorine level for the same effect.</p>}
        <div>
          <h2 className="text-base font-semibold">Dose for every product ({n(rise)} ppm in {Math.round(gal).toLocaleString("en-US")} gal)</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full text-sm" data-testid="products">
              <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Product</th><th className="px-3">Amount</th><th className="hidden px-3 sm:table-cell">Metric</th></tr></thead>
              <tbody>{KEYS.map((k) => { const P2 = PRODUCTS[k], x = dose(gal, rise, P2.form, P2.pct); return <tr key={k} className={`border-t border-[var(--border)] ${k === prod ? "font-semibold" : ""}`}><td className="px-3 py-1">{P2.label}</td><td className="px-3">{P2.form === "solid" ? (x.lb >= 1 ? `${n(x.lb, 2)} lb` : `${n(x.oz)} oz`) : (x.gal >= 1 ? `${n(x.gal, 2)} gal` : `${n(x.floz)} fl oz`)}</td><td className="hidden px-3 sm:table-cell">{P2.form === "solid" ? `${n(x.kg, 2)} kg` : `${n(x.liters, 2)} L`}</td></tr>; })}</tbody>
            </table>
          </div>
        </div>
      </>}
      <p className="text-xs subtle">Never mix different chlorine products (especially cal-hypo with trichlor or dichlor): they can react violently or catch fire. Add chemicals to water, not water to chemicals, with the pump running, and follow the label.</p>
    </div>
  );
}
