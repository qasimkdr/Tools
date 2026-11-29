"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { K, pitchFor, slipPct, speedAtSlip, theoretical, type SpeedUnit } from "@/lib/propSlip";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const UN: Record<SpeedUnit, string> = { mph: "mph", kmh: "km/h", kn: "knots" };

export default function PropSlipCalculator() {
  const [s, set] = useUrlState({ m: "slip", pitch: "24", rpm: "6000", gear: "2", spd: "60", slip: "12", u: "mph" });
  const u = (["mph", "kmh", "kn"].includes(s.u) ? s.u : "mph") as SpeedUnit;
  const mode = (["slip", "speed", "pitch"].includes(s.m) ? s.m : "slip") as "slip" | "speed" | "pitch";
  const pitch = Number(s.pitch), rpm = Number(s.rpm), gear = Number(s.gear), spd = Number(s.spd), slip = Number(s.slip);
  const err = !(rpm > 0) ? "Enter engine RPM (at wide-open throttle for top-speed checks)." : !(gear > 0) ? "Enter the gear ratio (e.g. 2.0 for 2:1; check your engine's manual)." : mode !== "pitch" && !(pitch > 0) ? "Enter the propeller pitch in inches (the second number on the prop, e.g. 14 × 21 → 21)." : mode === "slip" && !(spd > 0) ? "Enter your actual speed (GPS is best)." : mode !== "slip" && !(slip >= 0 && slip < 100) ? "Enter a slip percentage from 0 to 99." : mode === "pitch" && !(spd > 0) ? "Enter the target speed." : null;
  const theo = theoretical(pitch, rpm, gear, u);
  const res = mode === "slip" ? slipPct(theo, spd) : mode === "speed" ? speedAtSlip(theo, slip) : pitchFor(spd, rpm, gear, slip, u);
  const slipShown = mode === "slip" ? res : slip;
  const note = slipShown < 0 ? "Negative slip usually means a wrong gear ratio, pitch or tachometer/speed reading." : slipShown > 25 ? "Very high slip: check for a damaged prop, wrong pitch, too much bow lift, engine height or a tachometer that reads high." : slipShown <= 15 ? "Within the range many planing boats see with a well-matched prop (often around 10%)." : "Moderate slip; heavier, slower or displacement boats often run higher.";
  const propRpm = rpm / gear;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Prop slip calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "slip", label: "Prop slip %" }, { id: "speed", label: "Boat speed" }, { id: "pitch", label: "Pitch needed" }]} />
          <div className="grid grid-cols-2 gap-3">
            {mode !== "pitch" && <Field id="pitch" label="Propeller pitch" suffix="in" value={s.pitch} onChange={(v) => set("pitch", v)} min={0} hint="Diameter × pitch, e.g. 14 × 21" />}
            <Field id="rpm" label="Engine RPM" value={s.rpm} onChange={(v) => set("rpm", v)} min={0} inputMode="numeric" />
            <Field id="gear" label="Gear ratio (lower unit)" suffix=": 1" value={s.gear} onChange={(v) => set("gear", v)} min={0} hint="e.g. 1.86, 2.0, 2.33" />
            {mode !== "speed" && <Field id="spd" label={mode === "slip" ? "Actual speed" : "Target speed"} value={s.spd} onChange={(v) => set("spd", v)} min={0} />}
            {mode !== "slip" && <Field id="slip" label="Prop slip" suffix="%" value={s.slip} onChange={(v) => set("slip", v)} min={0} />}
            <div><label htmlFor="u" className="label">Speed unit</label><select id="u" className="field" value={u} onChange={(e) => set("u", e.target.value)}>{(Object.keys(UN) as SpeedUnit[]).map((k) => <option key={k} value={k}>{UN[k]}</option>)}</select></div>
          </div>
        </form>
        <ResultCard error={err} label={mode === "slip" ? "Prop slip" : mode === "speed" ? "Estimated boat speed" : "Propeller pitch needed"} value={err ? "–" : <span data-testid="out">{mode === "slip" ? `${r(res, 1)}%` : mode === "speed" ? `${r(res, 1)} ${UN[u]}` : `${r(res, 1)} in`}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{note}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {mode !== "pitch" && <Stat k="Theoretical speed (0% slip)" v={<span data-testid="theo">{r(theo, 2)} {UN[u]}</span>} />}
              <Stat k="Propeller RPM" v={r(propRpm, 0)} />
              {mode === "slip" && <Stat k="Efficiency (actual ÷ theoretical)" v={`${r(100 - res, 1)}%`} />}
              {mode !== "pitch" && <Stat k="Distance per prop turn (no slip)" v={`${r(pitch, 1)} in`} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {mode !== "pitch" && <li>Theoretical speed = pitch × RPM ÷ (gear × {r(K[u], 2)}) = {pitch} × {rpm} ÷ ({gear} × {r(K[u], 2)}) = {r(theo, 2)} {UN[u]}</li>}
                {mode === "slip" && <li>Slip = (theoretical − actual) ÷ theoretical = ({r(theo, 2)} − {spd}) ÷ {r(theo, 2)} = {r(res, 1)}%</li>}
                {mode === "speed" && <li>Speed = theoretical × (1 − slip) = {r(theo, 2)} × {r(1 - slip / 100, 3)} = {r(res, 1)} {UN[u]}</li>}
                {mode === "pitch" && <li>Pitch = speed × gear × {r(K[u], 2)} ÷ (RPM × (1 − slip)) = {spd} × {gear} × {r(K[u], 2)} ÷ ({rpm} × {r(1 - slip / 100, 3)}) = {r(res, 2)} in</li>}
                <li>{r(K[u], 2)} converts inches per minute to {UN[u]} ({u === "mph" ? "63,360 in per mile ÷ 60" : u === "kmh" ? "39,370 in per km ÷ 60" : "72,913 in per nautical mile ÷ 60"})</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {!err && <div>
        <h2 className="text-base font-semibold">Speed by pitch at {s.rpm} RPM and {mode === "slip" ? r(res, 0) : s.slip}% slip</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Pitch</th><th className="px-3">Theoretical</th><th className="px-3">With slip</th></tr></thead>
            <tbody>{[-4, -2, -1, 0, 1, 2, 4].map((d) => { const p = Math.round((mode === "pitch" ? res : pitch) + d); const t = theoretical(p, rpm, gear, u); const sl = mode === "slip" ? res : slip; return <tr key={d} className={`border-t border-[var(--border)] ${d === 0 ? "font-semibold" : ""}`}><td className="px-3 py-1">{p} in</td><td className="px-3">{r(t, 1)} {UN[u]}</td><td className="px-3">{r(speedAtSlip(t, sl), 1)} {UN[u]}</td></tr>; })}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">More pitch lowers wide-open-throttle RPM and less pitch raises it, so after any pitch change check that the engine still reaches the RPM range in its manual.</p>
      </div>}
    </div>
  );
}
