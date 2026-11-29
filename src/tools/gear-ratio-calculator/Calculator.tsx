"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { axleFor, mphFromRpm, outputRpm, outputTorque, ratioFromTeeth, rpmFromMph } from "@/lib/gearRatio";
import { parseTire } from "@/lib/tire";

const r = (x: number, d = 2) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");

export default function GearRatioCalculator() {
  const [s, set] = useUrlState({ m: "teeth", a1: "12", b1: "36", a2: "", b2: "", a3: "", b3: "", rin: "1500", tin: "", solve: "rpm", tire: "28", mph: "60", rpm: "3000", axle: "3.73", gear: "1", gears: "3.00, 2.00, 1.40, 1.00, 0.75", red: "", u: "mph" });
  const teeth = s.m !== "car";
  const pairs = [[s.a1, s.b1], [s.a2, s.b2], [s.a3, s.b3]].filter(([a, b]) => a !== "" || b !== "").map(([a, b]) => ({ driver: Number(a), driven: Number(b) }));
  const tErr = !pairs.length || pairs.some((p) => !(p.driver > 0 && p.driven > 0)) ? "Enter the number of teeth on the driver (input) and driven (output) gear for each stage." : null;
  const ratio = tErr ? NaN : ratioFromTeeth(pairs);
  const rin = Number(s.rin), tin = Number(s.tin);

  let tireIn: number = NaN, tireErr: string | null = null, tireLabel = "";
  if (/^\d+(\.\d+)?$/.test(s.tire.trim())) { tireIn = Number(s.tire); tireLabel = `${s.tire} in`; }
  else { try { const t = parseTire(s.tire); tireIn = t.diaIn; tireLabel = `${t.label} = ${r(t.diaIn, 1)} in`; } catch (e) { tireErr = (e as Error).message; } }
  const metric = s.u === "kmh";
  const spd = Number(s.mph), mph = metric ? spd / 1.609344 : spd;
  const rpm = Number(s.rpm), axle = Number(s.axle), gear = Number(s.gear);
  const solve = s.solve === "speed" ? "speed" : s.solve === "axle" ? "axle" : s.solve === "tire" ? "tire" : "rpm";
  const cErr = solve === "tire" ? (!(gear > 0) ? "Enter the transmission gear ratio." : !(axle > 0) ? "Enter the axle ratio." : !(mph > 0) ? "Enter the road speed." : !(rpm > 0) ? "Enter the engine RPM." : null) : tireErr ?? (!(tireIn > 10 && tireIn < 80) ? "Enter the tire diameter in inches (e.g. 28) or a tire size like 265/70R17." : !(gear > 0) ? "Enter the transmission gear ratio (1.00 for direct drive)." : solve !== "axle" && !(axle > 0) ? "Enter the axle (final drive) ratio." : solve !== "speed" && !(mph > 0) ? "Enter the road speed." : solve !== "rpm" && !(rpm > 0) ? "Enter the engine RPM." : null);
  const resTire = (mph * axle * gear * 63360 / (60 * Math.PI)) / rpm;
  if (solve === "tire" && Number.isFinite(resTire)) { tireIn = resTire; tireLabel = `${r(resTire, 1)} in (solved)`; }
  const resRpm = rpmFromMph(mph, axle, gear, tireIn), resMph = mphFromRpm(rpm, axle, gear, tireIn), resAxle = axleFor(rpm, mph, gear, tireIn);
  const sp = (m: number) => (metric ? m * 1.609344 : m);
  const su = metric ? "km/h" : "mph";
  const gears = s.gears.split(/[,\s]+/).map(Number).filter((x) => x > 0).slice(0, 10);
  const red = Number(s.red);
  const axleUsed = solve === "axle" ? resAxle : axle;
  const err = teeth ? tErr : cErr;
  const main = teeth ? `${r(ratio, 3)} : 1` : solve === "rpm" ? `${r(resRpm, 0)} RPM` : solve === "speed" ? `${r(sp(resMph), 1)} ${su}` : solve === "tire" ? `${r(resTire, 1)} in` : `${r(resAxle, 2)} : 1`;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Gear ratio calculator">
          <Segmented label="Calculate" value={teeth ? "teeth" : "car"} onChange={(v) => set("m", v)} options={[{ id: "teeth", label: "Gear ratio from teeth" }, { id: "car", label: "Vehicle RPM & speed" }]} />
          {teeth ? <>
            {[1, 2, 3].map((i) => <div key={i} className="grid grid-cols-2 gap-3">
              <Field id={`a${i}`} label={`Stage ${i}: driver teeth`} value={s[`a${i}` as "a1"]} onChange={(v) => set(`a${i}` as "a1", v)} min={0} inputMode="numeric" hint={i === 1 ? "Input gear" : "Optional (compound train)"} />
              <Field id={`b${i}`} label={`Stage ${i}: driven teeth`} value={s[`b${i}` as "b1"]} onChange={(v) => set(`b${i}` as "b1", v)} min={0} inputMode="numeric" hint={i === 1 ? "Output gear" : undefined} />
            </div>)}
            <div className="grid grid-cols-2 gap-3">
              <Field id="rin" label="Input speed (optional)" suffix="RPM" value={s.rin} onChange={(v) => set("rin", v)} min={0} />
              <Field id="tin" label="Input torque (optional)" suffix="N·m" value={s.tin} onChange={(v) => set("tin", v)} min={0} />
            </div>
          </> : <>
            <Segmented label="Solve for" value={solve} onChange={(v) => set("solve", v)} options={[{ id: "rpm", label: "Engine RPM" }, { id: "speed", label: "Road speed" }, { id: "axle", label: "Axle ratio" }, { id: "tire", label: "Tire diameter" }]} />
            <div className="grid grid-cols-2 gap-3">
              {solve !== "tire" && <div><label htmlFor="tire" className="label">Tire diameter or size</label><input id="tire" className="field" value={s.tire} onChange={(e) => set("tire", e.target.value)} /><p className="mt-1 text-xs subtle">{tireLabel || "28 or 265/70R17 or 33x12.50R15"}</p></div>}
              <Field id="gear" label="Transmission gear ratio" value={s.gear} onChange={(v) => set("gear", v)} min={0} hint="1.00 = direct; overdrive < 1" />
              {solve !== "axle" && <Field id="axle" label="Axle (final drive) ratio" value={s.axle} onChange={(v) => set("axle", v)} min={0} hint="Ring ÷ pinion teeth, e.g. 3.73" />}
              {solve !== "speed" && <div className="grid grid-cols-[1fr_5.5rem] gap-2"><Field id="mph" label="Road speed" value={s.mph} onChange={(v) => set("mph", v)} min={0} /><div><label htmlFor="u" className="label">Unit</label><select id="u" className="field" value={metric ? "kmh" : "mph"} onChange={(e) => set("u", e.target.value)}><option value="mph">mph</option><option value="kmh">km/h</option></select></div></div>}
              {(solve === "speed" || solve === "axle" || solve === "tire") && <Field id="rpm" label="Engine speed" suffix="RPM" value={s.rpm} onChange={(v) => set("rpm", v)} min={0} />}
            </div>
            <div><label htmlFor="gears" className="label">All transmission gears (optional)</label><input id="gears" className="field" value={s.gears} onChange={(e) => set("gears", e.target.value)} /><p className="mt-1 text-xs subtle">From your transmission&apos;s spec sheet, first gear first</p></div>
            <Field id="red" label="Redline (optional)" suffix="RPM" value={s.red} onChange={(v) => set("red", v)} min={0} hint="Top speed in each gear" />
          </>}
        </form>
        <ResultCard error={err} label={teeth ? "Gear ratio" : solve === "rpm" ? "Engine RPM" : solve === "speed" ? "Road speed" : solve === "tire" ? "Tire diameter needed" : "Axle ratio needed"} value={err ? "–" : <span data-testid="out">{main}</span>}>
          {!err && teeth && <>
            <p className="mt-1 text-sm muted">{ratio > 1 ? `Reduction: the output turns ${r(ratio, 3)}× slower with ${r(ratio, 3)}× the torque.` : ratio < 1 ? `Overdrive: the output turns ${r(1 / ratio, 3)}× faster with less torque.` : "1:1: same speed and torque."}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              {rin > 0 && <Stat k="Output speed" v={<span data-testid="rpmout">{r(outputRpm(rin, ratio), 1)} RPM</span>} />}
              {tin > 0 && <Stat k="Output torque (no losses)" v={`${r(outputTorque(tin, ratio), 1)} N·m`} />}
              <Stat k="Ratio as decimal" v={r(ratio, 4)} />
              <Stat k="Input turns per output turn" v={r(ratio, 3)} />
            </dl>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
              {pairs.map((p, i) => <li key={i}>Stage {i + 1}: {p.driven} ÷ {p.driver} = {r(p.driven / p.driver, 4)}</li>)}
              {pairs.length > 1 && <li>Total = {pairs.map((p) => r(p.driven / p.driver, 4)).join(" × ")} = {r(ratio, 4)}</li>}
              {rin > 0 && <li>Output = {rin} ÷ {r(ratio, 4)} = {r(outputRpm(rin, ratio), 1)} RPM</li>}
            </ol>
          </>}
          {!err && !teeth && <>
            <p className="mt-1 text-sm muted">Tire {tireLabel}; overall ratio {r(gear * axleUsed, 3)} : 1 (gear × axle).</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Overall gear ratio" v={r(gear * axleUsed, 3)} />
              <Stat k="Tire revolutions per mile" v={r(63360 / (Math.PI * tireIn), 0)} />
              {solve === "rpm" && <Stat k={`RPM at 70 ${su}`} v={r(rpmFromMph(metric ? 70 / 1.609344 : 70, axle, gear, tireIn), 0)} />}
              {solve === "speed" && <Stat k="Speed at 1,000 RPM" v={`${r(sp(mphFromRpm(1000, axle, gear, tireIn)), 1)} ${su}`} />}
            </dl>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
              {solve === "rpm" && <li>RPM = mph × axle × gear × 336.13 ÷ tire = {r(mph, 1)} × {axle} × {gear} × 336.13 ÷ {r(tireIn, 2)} = {r(resRpm, 0)}</li>}
              {solve === "speed" && <li>mph = RPM × tire ÷ (axle × gear × 336.13) = {rpm} × {r(tireIn, 2)} ÷ ({axle} × {gear} × 336.13) = {r(resMph, 1)} mph</li>}
              {solve === "tire" && <li>Tire = mph × axle × gear × 336.13 ÷ RPM = {r(mph, 1)} × {axle} × {gear} × 336.13 ÷ {rpm} = {r(resTire, 2)} in</li>}
              {solve === "axle" && <li>Axle = RPM × tire ÷ (mph × gear × 336.13) = {rpm} × {r(tireIn, 2)} ÷ ({r(mph, 1)} × {gear} × 336.13) = {r(resAxle, 2)}</li>}
              <li>336.13 = 63,360 inches per mile ÷ (60 minutes × π)</li>
            </ol>
            <p className="mt-3 text-xs subtle">Ignores torque-converter slip and tire growth at speed, so real RPM can differ slightly.</p>
          </>}
        </ResultCard>
      </div>
      {!err && !teeth && gears.length > 0 && Number.isFinite(axleUsed) && <div>
        <h2 className="text-base font-semibold">Every gear (axle {r(axleUsed, 2)}, tire {r(tireIn, 1)} in)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="gears">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Gear</th><th className="px-3">Ratio</th><th className="px-3">RPM at {r(sp(mph), 0)} {su}</th><th className="px-3">{red > 0 ? `Speed at ${red}` : `${su} per 1,000 RPM`}</th></tr></thead>
            <tbody>{gears.map((g, i) => <tr key={i} className="border-t border-[var(--border)]"><td className="px-3 py-1">{i + 1}</td><td className="px-3">{g}</td><td className="px-3">{mph > 0 ? r(rpmFromMph(mph, axleUsed, g, tireIn), 0) : "–"}</td><td className="px-3">{r(sp(mphFromRpm(red > 0 ? red : 1000, axleUsed, g, tireIn)), 1)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
