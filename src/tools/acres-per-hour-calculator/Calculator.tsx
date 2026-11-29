"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { D497, HA_PER_ACRE, acresPerHour, speedFor } from "@/lib/fieldCapacity";

const r = (x: number, d = 2) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const hm = (h: number) => { if (!Number.isFinite(h)) return "–"; const m = Math.round(h * 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };

export default function AcresPerHourCalculator() {
  const [s, set] = useUrlState({ u: "us", wu: "ft", w: "15", ov: "0", sp: "5", eff: "80", area: "40", m: "rate", goal: "10", cost: "" });
  const us = s.u === "us";
  const wIn = s.wu === "in" && us;
  const wRaw = Number(s.w), ov = Number(s.ov) || 0;
  // working width in feet (imperial) — overlap entered in the same unit as width
  const widthFt = us ? (wIn ? (wRaw - ov) / 12 : wRaw - ov) : (wRaw - ov) * 3.28083989501;
  const mph = us ? Number(s.sp) : Number(s.sp) / 1.609344;
  const eff = Number(s.eff) / 100;
  const area = Number(s.area); // acres or hectares
  const areaAc = us ? area : area / HA_PER_ACRE;
  const speedMode = s.m === "speed";
  const goal = Number(s.goal), goalAc = us ? goal : goal / HA_PER_ACRE;
  const err = !(wRaw > 0) ? "Enter the implement's working width." : !(widthFt > 0) ? "Overlap must be smaller than the width." : !(eff > 0 && eff <= 1) ? "Enter field efficiency from 1% to 100%."
    : speedMode ? (!(goal > 0) ? "Enter the rate you want to reach." : null) : !(mph > 0 && mph <= 40) ? "Enter a ground speed above 0." : null;
  const theo = acresPerHour(mph, widthFt, 1), eac = acresPerHour(mph, widthFt, eff);
  const needMph = speedFor(goalAc, widthFt, eff);
  const rateShown = us ? eac : eac * HA_PER_ACRE;
  const aU = us ? "ac" : "ha", sU = us ? "mph" : "km/h";
  const hours = areaAc > 0 ? areaAc / eac : NaN;
  const cost = Number(s.cost);
  const speeds = us ? [3, 4, 5, 6, 8, 10] : [5, 6, 8, 10, 12, 15];
  const effs = [60, 70, 80, 90];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Acres per hour calculator">
          <Segmented label="Units" value={us ? "us" : "metric"} onChange={(v) => set("u", v)} options={[{ id: "us", label: "Imperial (ft, mph, acres)" }, { id: "metric", label: "Metric (m, km/h, ha)" }]} />
          <Segmented label="Calculate" value={speedMode ? "speed" : "rate"} onChange={(v) => set("m", v)} options={[{ id: "rate", label: "Acres per hour" }, { id: "speed", label: "Speed needed" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="w" label="Working width" suffix={us ? (wIn ? "in" : "ft") : "m"} value={s.w} onChange={(v) => set("w", v)} min={0} hint="Mower deck, boom, header or toolbar" />
            {us && <div>
              <label htmlFor="wu" className="label">Width unit</label>
              <select id="wu" className="field" value={wIn ? "in" : "ft"} onChange={(e) => set("wu", e.target.value)}><option value="ft">Feet</option><option value="in">Inches (mower decks)</option></select>
            </div>}
            <Field id="ov" label="Overlap per pass" suffix={us ? (wIn ? "in" : "ft") : "m"} value={s.ov} onChange={(v) => set("ov", v)} min={0} hint="Subtracted from width" />
            {!speedMode ? <Field id="sp" label="Ground speed" suffix={sU} value={s.sp} onChange={(v) => set("sp", v)} min={0} />
              : <Field id="goal" label={`Target rate`} suffix={`${aU}/h`} value={s.goal} onChange={(v) => set("goal", v)} min={0} />}
            <Field id="eff" label="Field efficiency" suffix="%" value={s.eff} onChange={(v) => set("eff", v)} min={0} hint="Time lost to turns, overlap, refills" />
            <Field id="area" label="Field size (optional)" suffix={aU} value={s.area} onChange={(v) => set("area", v)} min={0} />
            <Field id="cost" label="Cost per hour (optional)" prefix="$" value={s.cost} onChange={(v) => set("cost", v)} min={0} hint="Machine + operator" />
          </div>
        </form>
        <ResultCard error={err} label={speedMode ? "Ground speed needed" : "Effective field capacity"} value={err ? "–" : <span data-testid="rate">{speedMode ? `${r(us ? needMph : needMph * 1.609344, 1)} ${sU}` : `${r(rateShown)} ${aU}/h`}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{speedMode ? `To cover ${goal} ${aU}/h with ${r(us ? widthFt : widthFt / 3.28083989501, 2)} ${us ? "ft" : "m"} of working width at ${s.eff}% efficiency.` : `${r(us ? widthFt : widthFt / 3.28083989501, 2)} ${us ? "ft" : "m"} working width at ${s.sp} ${sU} and ${s.eff}% field efficiency.`}</p>
            {!speedMode && <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Theoretical (100%)" v={`${r(us ? theo : theo * HA_PER_ACRE)} ${aU}/h`} />
              <Stat k={us ? "Hectares per hour" : "Acres per hour"} v={<span data-testid="alt">{r(us ? eac * HA_PER_ACRE : eac)} {us ? "ha" : "ac"}/h</span>} />
              <Stat k={`Minutes per ${us ? "acre" : "hectare"}`} v={`${r(60 / rateShown, 1)} min`} />
              <Stat k="Square feet per hour" v={`${r(eac * 43560, 0)} ft²`} />
              {areaAc > 0 && <Stat k={`Time for ${area} ${aU}`} v={<span data-testid="time">{hm(hours)}</span>} />}
              {areaAc > 0 && cost > 0 && <Stat k="Job cost" v={<span data-testid="cost">${r(hours * cost, 2)} (${r(cost / rateShown, 2)}/{aU})</span>} />}
            </dl>}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Working width: {s.w}{ov ? ` − ${ov}` : ""} {us ? (wIn ? "in" : "ft") : "m"} = {r(widthFt, 3)} ft</li>
                {!speedMode ? <>
                  {!us && <li>Speed: {s.sp} km/h ÷ 1.609 = {r(mph, 3)} mph</li>}
                  <li>Acres/h = mph × width (ft) × efficiency ÷ 8.25 = {r(mph, 3)} × {r(widthFt, 3)} × {eff} ÷ 8.25 = <strong>{r(eac, 3)} ac/h</strong>{!us ? ` = ${r(rateShown, 3)} ha/h` : ""}</li>
                  {areaAc > 0 && <li>Time: {r(areaAc, 3)} ac ÷ {r(eac, 3)} ac/h = {r(hours, 2)} h</li>}
                </> : <li>Speed = acres/h × 8.25 ÷ (width × efficiency) = {r(goalAc, 3)} × 8.25 ÷ ({r(widthFt, 3)} × {eff}) = <strong>{r(needMph, 2)} mph</strong></li>}
                <li>8.25 = 43,560 ft² per acre ÷ 5,280 ft per mile</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {!err && !speedMode && <div>
        <h2 className="text-base font-semibold">{aU === "ac" ? "Acres" : "Hectares"} per hour by speed and efficiency (your width)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Speed</th>{effs.map((e) => <th key={e} className="px-3">{e}%</th>)}</tr></thead>
            <tbody>{speeds.map((v) => { const m = us ? v : v / 1.609344; return <tr key={v} className="border-t border-[var(--border)]"><td className="px-3 py-1">{v} {sU}</td>{effs.map((e) => { const a = acresPerHour(m, widthFt, e / 100); return <td key={e} className="px-3">{r(us ? a : a * HA_PER_ACRE, 1)}</td>; })}</tr>; })}</tbody>
          </table>
        </div>
      </div>}
      <div>
        <h2 className="text-base font-semibold">Typical field efficiency (ASABE D497 examples)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="d497">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Operation</th><th className="px-3">Range</th><th className="px-3">Typical</th><th className="px-3">Typical speed</th></tr></thead>
            <tbody>{D497.map((x) => <tr key={x.op} className="border-t border-[var(--border)]"><td className="px-3 py-1"><button type="button" className="text-left underline decoration-dotted" onClick={() => { set("eff", String(x.typ)); if (x.mph) set("sp", String(us ? x.mph : Math.round(x.mph * 1.609344 * 10) / 10)); }}>{x.op}</button></td><td className="px-3">{x.lo}–{x.hi}%</td><td className="px-3">{x.typ}%</td><td className="px-3">{x.mph ? `${us ? x.mph : r(x.mph * 1.609344, 1)} ${sU}` : "–"}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Tap an operation to use its typical efficiency and speed. For mowing, spraying and planting, time a few passes of your own and use your measured efficiency.</p>
      </div>
    </div>
  );
}
