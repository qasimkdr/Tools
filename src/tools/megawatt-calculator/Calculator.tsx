"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { EIA_HOME_KWH_2022, HOURS_PER_YEAR, POWER_UNITS, ampsFromMw, convertPower, energy, homesPowered, mvaFromMw, mwFromVI, type PowerUnit } from "@/lib/mw";

const UNITS = Object.keys(POWER_UNITS) as PowerUnit[];
const fmt = (x: number) => {
  if (!Number.isFinite(x)) return "–";
  if (x === 0) return "0";
  const a = Math.abs(x);
  if (a >= 1e15 || a < 1e-6) return x.toExponential(4).replace("e+", " × 10^").replace("e-", " × 10^-");
  return Number(x.toPrecision(7)).toLocaleString("en-US", { maximumFractionDigits: 6 });
};

export default function MegawattCalculator() {
  const [s, set] = useUrlState({ m: "conv", v: "1", u: "MW", kv: "13.8", a: "1000", pf: "0.9", ph: "3", mw: "5", hr: "24", cf: "100" });
  const mode = s.m === "vi" ? "vi" : s.m === "energy" ? "energy" : "conv";
  const unit = (UNITS.includes(s.u as PowerUnit) ? s.u : "MW") as PowerUnit;
  const v = Number(s.v), kv = Number(s.kv), amps = Number(s.a), pf = Number(s.pf), three = s.ph !== "1";
  const mwIn = Number(s.mw), hr = Number(s.hr), cf = Number(s.cf) / 100;

  let err: string | null = null, label = "", main = "";
  let mw = NaN;
  if (mode === "conv") {
    err = s.v === "" || !Number.isFinite(v) || v < 0 ? "Enter a power value of 0 or more." : null;
    mw = convertPower(v, unit, "MW"); label = `${fmt(v)} ${POWER_UNITS[unit].label} in megawatts`; main = `${fmt(mw)} MW`;
  } else if (mode === "vi") {
    err = !(kv > 0) ? "Enter the voltage in kilovolts (line-to-line for three-phase)." : !(amps > 0) ? "Enter the current in amps." : !(pf > 0 && pf <= 1) ? "Enter a power factor between 0 and 1." : null;
    mw = mwFromVI(kv, amps, pf, three); label = `Real power, ${three ? "three-phase" : "single-phase"}`; main = `${fmt(mw)} MW`;
  } else {
    err = !(mwIn > 0) ? "Enter the plant or load size in megawatts." : !(hr > 0) ? "Enter the number of hours." : !(cf > 0 && cf <= 1) ? "Enter a capacity factor from 1% to 100%." : null;
    mw = mwIn; const e = energy(mwIn, hr, cf); label = `Energy over ${fmt(hr)} hours`; main = `${fmt(e.mwh)} MWh`;
  }
  const e = energy(mwIn, hr, cf);
  const yearly = energy(mwIn, HOURS_PER_YEAR, cf);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e2) => e2.preventDefault()} aria-label="Megawatt calculator">
          <Segmented label="Calculate" value={mode} onChange={(x) => set("m", x)} options={[{ id: "conv", label: "Convert units" }, { id: "vi", label: "From volts & amps" }, { id: "energy", label: "MW to MWh & homes" }]} />
          {mode === "conv" && <div className="grid gap-3 sm:grid-cols-2">
            <Field id="v" label="Power" value={s.v} onChange={(x) => set("v", x)} min={0} />
            <div>
              <label htmlFor="u" className="label">Unit</label>
              <select id="u" className="field" value={unit} onChange={(e2) => set("u", e2.target.value)}>{UNITS.map((k) => <option key={k} value={k}>{POWER_UNITS[k].label}</option>)}</select>
            </div>
          </div>}
          {mode === "vi" && <>
            <Segmented label="System" value={three ? "3" : "1"} onChange={(x) => set("ph", x)} options={[{ id: "3", label: "Three-phase" }, { id: "1", label: "Single-phase" }]} />
            <div className="grid grid-cols-3 gap-3">
              <Field id="kv" label="Voltage" suffix="kV" value={s.kv} onChange={(x) => set("kv", x)} min={0} hint={three ? "Line-to-line" : undefined} />
              <Field id="a" label="Current" suffix="A" value={s.a} onChange={(x) => set("a", x)} min={0} />
              <Field id="pf" label="Power factor" value={s.pf} onChange={(x) => set("pf", x)} min={0} hint="1 for resistive" />
            </div>
          </>}
          {mode === "energy" && <div className="grid grid-cols-3 gap-3">
            <Field id="mw" label="Power" suffix="MW" value={s.mw} onChange={(x) => set("mw", x)} min={0} />
            <Field id="hr" label="Time" suffix="h" value={s.hr} onChange={(x) => set("hr", x)} min={0} hint="8,760 = 1 year" />
            <Field id="cf" label="Capacity factor" suffix="%" value={s.cf} onChange={(x) => set("cf", x)} min={0} hint="Share of full output" />
          </div>}
        </form>
        <ResultCard error={err} label={label} value={err ? "–" : <span data-testid="mw">{main}</span>}>
          {!err && <>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {mode !== "energy" ? <>
                <Stat k="Kilowatts" v={<span data-testid="kw">{fmt(mw * 1e3)} kW</span>} />
                <Stat k="Watts" v={`${fmt(mw * 1e6)} W`} />
                <Stat k="Gigawatts" v={`${fmt(mw / 1e3)} GW`} />
                <Stat k="Horsepower" v={<span data-testid="hp">{fmt(convertPower(mw, "MW", "hp"))} hp</span>} />
                <Stat k="BTU per hour" v={`${fmt(convertPower(mw, "MW", "btuh"))} BTU/h`} />
                {mode === "vi" ? <Stat k="Apparent power" v={`${fmt(mvaFromMw(mw, pf))} MVA`} /> : <Stat k="Energy in 1 hour" v={`${fmt(mw)} MWh`} />}
              </> : <>
                <Stat k="Kilowatt-hours" v={<span data-testid="kwh">{fmt(e.kwh)} kWh</span>} />
                <Stat k="Gigawatt-hours" v={`${fmt(e.gwh)} GWh`} />
                <Stat k="Yearly output" v={<span data-testid="yearly">{fmt(yearly.mwh)} MWh/yr</span>} />
                <Stat k="Average homes supplied" v={<span data-testid="homes">{fmt(Math.round(homesPowered(mwIn, cf)))}</span>} />
                <Stat k="Average power delivered" v={`${fmt(mwIn * cf)} MW`} />
                <Stat k="Full-load hours per year" v={`${fmt(Math.round(HOURS_PER_YEAR * cf))} h`} />
              </>}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {mode === "conv" && <><li>1 {unit} = {fmt(POWER_UNITS[unit].w)} W; 1 MW = 1,000,000 W</li><li>{fmt(v)} × {fmt(POWER_UNITS[unit].w)} ÷ 1,000,000 = <strong>{fmt(mw)} MW</strong></li></>}
                {mode === "vi" && <><li>P = {three ? "√3 × " : ""}V × I × PF = {three ? "1.732 × " : ""}{fmt(kv * 1000)} V × {fmt(amps)} A × {pf}</li><li>= {fmt(mw * 1e6)} W = <strong>{fmt(mw)} MW</strong></li><li>Current for this power: I = P ÷ ({three ? "√3 × " : ""}V × PF) = {fmt(ampsFromMw(mw, kv, pf, three))} A</li></>}
                {mode === "energy" && <><li>Energy = power × time × capacity factor = {fmt(mwIn)} MW × {fmt(hr)} h × {fmt(cf)} = <strong>{fmt(e.mwh)} MWh</strong></li><li>Yearly: {fmt(mwIn)} × 8,760 h × {fmt(cf)} = {fmt(yearly.mwh)} MWh = {fmt(yearly.kwh)} kWh</li><li>Homes: {fmt(yearly.kwh)} kWh ÷ {EIA_HOME_KWH_2022.toLocaleString("en-US")} kWh per home (EIA, 2022) ≈ {fmt(Math.round(homesPowered(mwIn, cf)))}</li></>}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {mode === "conv" && !err && <div>
        <h2 className="text-base font-semibold">{fmt(v)} {unit} in every power unit</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="all">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Unit</th><th className="px-3">Value</th></tr></thead>
            <tbody>{UNITS.map((k) => <tr key={k} className={`border-t border-[var(--border)] ${k === unit ? "font-semibold" : ""}`}><td className="px-3 py-1">{POWER_UNITS[k].label}</td><td className="px-3">{fmt(convertPower(v, unit, k))}</td></tr>)}</tbody>
          </table>
        </div>
      </div>}
      <div>
        <h2 className="text-base font-semibold">Megawatt conversion table</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Megawatts</th><th className="px-3">Kilowatts</th><th className="px-3">Horsepower</th><th className="hidden px-3 sm:table-cell">BTU/h</th></tr></thead>
            <tbody>{[0.001, 0.01, 0.1, 0.5, 1, 2, 5, 10, 50, 100, 500, 1000].map((x) => <tr key={x} className="border-t border-[var(--border)]"><td className="px-3 py-1">{fmt(x)} MW</td><td className="px-3">{fmt(x * 1000)} kW</td><td className="px-3">{fmt(convertPower(x, "MW", "hp"))}</td><td className="hidden px-3 sm:table-cell">{fmt(convertPower(x, "MW", "btuh"))}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
