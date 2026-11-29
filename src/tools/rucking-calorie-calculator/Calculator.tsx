"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { KG_PER_LB, MS_PER_MPH, TERRAIN, kcalPerHour, pandolf, ruck, type TerrainId } from "@/lib/ruck";

const n0 = (x: number) => Math.round(x).toLocaleString("en-US");
const n1 = (x: number) => (Math.round(x * 10) / 10).toLocaleString("en-US");

export default function RuckingCalorieCalculator() {
  const [s, set] = useUrlState({ u: "us", bw: "180", pack: "30", sp: "3", pace: "", t: "60", by: "time", d: "4", g: "0", gm: "pct", el: "", ter: "road", wk: "3" });
  const us = s.u === "us";
  const bw = Number(s.bw), pack = Number(s.pack);
  // Pace (min:ss per mile/km) overrides speed when filled in.
  const pm = s.pace.trim().match(/^(\d{1,2})(?::([0-5]?\d))?$/);
  const paceMin = pm ? Number(pm[1]) + Number(pm[2] ?? 0) / 60 : NaN;
  const sp = paceMin > 0 ? 60 / paceMin : Number(s.sp);
  const byDistEarly = s.by === "dist";
  const elevMode = s.gm === "elev" && byDistEarly;
  const distFt = Number(s.d) * (us ? 5280 : 3280.84), elevFt = Number(s.el) * (us ? 1 : 3.28084);
  const g = elevMode ? (distFt > 0 && elevFt >= 0 ? Math.round((elevFt / distFt) * 1000) / 10 : NaN) : Number(s.g);
  const bodyKg = us ? bw * KG_PER_LB : bw, loadKg = us ? pack * KG_PER_LB : pack;
  const speedMs = us ? sp * MS_PER_MPH : sp / 3.6;
  const ter = TERRAIN.find((x) => x.id === s.ter) ?? TERRAIN[0];
  const byDist = byDistEarly;
  const hours = byDist ? (Number(s.d) / (sp || NaN)) : Number(s.t) / 60;
  const err = !(bodyKg >= 25 && bodyKg <= 250) ? `Enter your body weight (${us ? "55–550 lb" : "25–250 kg"}).`
    : !(loadKg >= 0 && loadKg <= bodyKg) ? "Enter a pack weight from 0 up to your body weight."
    : !(speedMs > 0 && speedMs <= 2.5) ? `Enter a walking speed above 0 and up to ${us ? "5.6 mph" : "9 km/h"} (the equation is for walking, not running).`
    : s.pace.trim() !== "" && !(paceMin > 0) ? "Enter pace as minutes:seconds, e.g. 18:30." : elevMode && s.el === "" ? `Enter the total elevation gain (${us ? "feet" : "meters"}).` : !(g >= 0 && g <= 25) || (!elevMode && s.g === "") ? "Enter a grade from 0% (flat) to 25% (steep uphill)."
    : !(hours > 0 && hours <= 24) ? (byDist ? "Enter the distance you will ruck." : "Enter how long you will ruck (minutes).") : null;
  const r = err ? null : ruck({ bodyKg, loadKg, speedMs, grade: g, eta: ter.eta }, hours);
  const wUnit = us ? "lb" : "kg", dUnit = us ? "mi" : "km";
  const toggle = (u: string) => {
    if (u === s.u) return;
    const f = u === "metric" ? KG_PER_LB : 1 / KG_PER_LB, fs = u === "metric" ? 1.609344 : 1 / 1.609344;
    const r1 = (x: string, k: number) => (x === "" ? "" : String(Math.round(Number(x) * k * 10) / 10));
    set("u", u); set("bw", r1(s.bw, f)); set("pack", r1(s.pack, f)); set("sp", r1(s.sp, fs)); set("d", r1(s.d, fs)); set("pace", ""); set("el", r1(s.el, u === "metric" ? 0.3048 : 1 / 0.3048));
  };
  const packs = us ? [0, 10, 20, 30, 40, 50] : [0, 5, 10, 15, 20, 25];
  const grades = [0, 3, 6, 10];
  const fmtH = (h: number) => { const m = Math.round(h * 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Rucking calorie calculator">
          <Segmented label="Units" value={us ? "us" : "metric"} onChange={toggle} options={[{ id: "us", label: "Imperial (lb, mph)" }, { id: "metric", label: "Metric (kg, km/h)" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="bw" label="Body weight" suffix={wUnit} value={s.bw} onChange={(v) => set("bw", v)} min={0} />
            <Field id="pack" label="Pack (ruck) weight" suffix={wUnit} value={s.pack} onChange={(v) => set("pack", v)} min={0} hint="Include water and vest" />
            <Field id="sp" label="Walking speed" suffix={us ? "mph" : "km/h"} value={s.sp} onChange={(v) => set("sp", v)} min={0} hint={us ? "3 mph = 20:00 per mile" : "5 km/h = 12:00 per km"} />
            <div>
              <label htmlFor="pace" className="label">or pace (optional)</label>
              <input id="pace" className="field tabular-nums" inputMode="numeric" placeholder={us ? "min:sec per mile" : "min:sec per km"} value={s.pace} onChange={(e) => set("pace", e.target.value)} />
              <p className="mt-1 text-xs subtle">{paceMin > 0 ? `= ${Math.round(sp * 100) / 100} ${us ? "mph" : "km/h"}` : "Overrides speed, e.g. 18:30"}</p>
            </div>
          </div>
          {byDist && <Segmented label="Hills entered as" value={elevMode ? "elev" : "pct"} onChange={(v) => set("gm", v)} options={[{ id: "pct", label: "Average grade %" }, { id: "elev", label: "Elevation gain" }]} />}
          {elevMode ? <Field id="el" label="Total elevation gain" suffix={us ? "ft" : "m"} value={s.el} onChange={(v) => set("el", v)} min={0} hint={Number.isFinite(g) ? `Average grade ≈ ${g}% over the distance` : "From your route or watch"} />
            : <Field id="g" label="Uphill grade" suffix="%" value={s.g} onChange={(v) => set("g", v)} min={0} hint="0 = flat; treadmill incline" />}
          <div>
            <label htmlFor="ter" className="label">Terrain</label>
            <select id="ter" className="field" value={ter.id} onChange={(e) => set("ter", e.target.value as TerrainId)}>{TERRAIN.map((x) => <option key={x.id} value={x.id}>{x.label} (η = {x.eta})</option>)}</select>
          </div>
          <Segmented label="Ruck length by" value={byDist ? "dist" : "time"} onChange={(v) => set("by", v)} options={[{ id: "time", label: "Time" }, { id: "dist", label: "Distance" }]} />
          {byDist ? <Field id="d" label="Distance" suffix={dUnit} value={s.d} onChange={(v) => set("d", v)} min={0} />
            : <Field id="t" label="Duration" suffix="min" value={s.t} onChange={(v) => set("t", v)} min={0} inputMode="numeric" />}
        </form>
        <ResultCard error={err} label="Calories burned rucking" value={r ? <span data-testid="kcal">{n0(r.total)} kcal</span> : "–"}>
          {r && <>
            <p className="mt-1 text-sm muted">{fmtH(hours)} at {Math.round(sp * 100) / 100} {us ? "mph" : "km/h"} carrying {s.pack} {wUnit} on {ter.label.toLowerCase()}{g > 0 ? `, ${g}% grade` : ""}.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Calories per hour" v={<span data-testid="perhour">{n0(r.kcalPerHour)} kcal/h</span>} />
              <Stat k="Same walk without the pack" v={<span data-testid="unloaded">{n0(r.unloadedTotal)} kcal</span>} />
              <Stat k="Extra from the pack" v={<span data-testid="extra">+{n0(r.extra)} kcal ({n0(r.extraPct)}%)</span>} />
              <Stat k={`Calories per ${us ? "mile" : "km"}`} v={`${n0(us ? r.perMile : r.perKm)} kcal`} />
              <Stat k="Distance" v={`${n1(us ? r.miles : r.km)} ${dUnit}`} />
              <Stat k="Metabolic rate" v={`${n0(r.watts)} W`} />
              <Stat k="Pace" v={`${Math.floor(Math.round(3600 / sp) / 60)}:${String(Math.round(3600 / sp) % 60).padStart(2, "0")} per ${us ? "mile" : "km"}`} />
              <Stat k="Average grade" v={`${g}%`} />
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step (Pandolf equation)</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Convert: W = {n1(bodyKg)} kg body, L = {n1(loadKg)} kg load, V = {(Math.round(speedMs * 1000) / 1000)} m/s, G = {g}%, η = {ter.eta}</li>
                <li>Standing: 1.5 × W = {n1(r.standing)} W</li>
                <li>Load: 2.0 × (W + L) × (L ÷ W)² = {n1(r.load)} W</li>
                <li>Walking: η × (W + L) × (1.5V² + 0.35 × V × G) = {n1(r.walking)} W</li>
                <li>M = {n1(r.standing)} + {n1(r.load)} + {n1(r.walking)} = {n1(r.watts)} W × 0.86 = {n0(r.kcalPerHour)} kcal/h</li>
                <li>{n0(r.kcalPerHour)} kcal/h × {Math.round(hours * 1000) / 1000} h = <strong>{n0(r.total)} kcal</strong></li>
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">Gross calories (resting burn included). Studies find the Pandolf equation underestimates heavy loads and faster speeds, so treat this as a floor. Downhill walking isn&apos;t modeled.</p>
          </>}
        </ResultCard>
      </div>
      {r && <>
        <div>
          <h2 className="text-base font-semibold">Calories per hour by pack weight and grade</h2>
          <p className="mt-1 text-sm muted">Your body weight, speed and terrain; kcal per hour.</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="w-full text-sm" data-testid="table">
              <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Pack</th>{grades.map((gg) => <th key={gg} className="px-3">{gg}% grade</th>)}</tr></thead>
              <tbody>{packs.map((p) => {
                const L = us ? p * KG_PER_LB : p;
                return <tr key={p} className="border-t border-[var(--border)]"><td className="px-3 py-1">{p} {wUnit}</td>{grades.map((gg) => <td key={gg} className="px-3">{n0(kcalPerHour(pandolf({ bodyKg, loadKg: L, speedMs, grade: gg, eta: ter.eta }).watts))}</td>)}</tr>;
              })}</tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="text-base font-semibold">Calories per hour by speed</h2>
          <svg viewBox="0 0 300 130" className="mt-3 w-full max-w-xl" role="img" aria-label="Bar chart of calories per hour at different walking speeds, with and without the pack" data-testid="chart">
            {(us ? [2, 2.5, 3, 3.5, 4, 4.5] : [3, 4, 5, 6, 7]).map((v, i, arr) => {
              const V = us ? v * MS_PER_MPH : v / 3.6;
              const a = kcalPerHour(pandolf({ bodyKg, loadKg, speedMs: V, grade: g, eta: ter.eta }).watts), b = kcalPerHour(pandolf({ bodyKg, loadKg: 0, speedMs: V, grade: g, eta: ter.eta }).watts);
              const max = kcalPerHour(pandolf({ bodyKg, loadKg, speedMs: us ? 4.5 * MS_PER_MPH : 7 / 3.6, grade: g, eta: ter.eta }).watts);
              const w = 300 / arr.length, h = (x: number) => (x / max) * 90;
              return <g key={v}><rect x={i * w + 6} y={100 - h(b)} width={w / 2 - 6} height={h(b)} rx={2} fill="var(--color-brand-500)" fillOpacity={0.35} /><rect x={i * w + w / 2} y={100 - h(a)} width={w / 2 - 6} height={h(a)} rx={2} fill="var(--color-brand-500)" /><text x={i * w + w / 2} y={113} fontSize={8} textAnchor="middle" fill="currentColor">{v} {us ? "mph" : "km/h"}</text><text x={i * w + w * 0.75 - 3} y={96 - h(a)} fontSize={7} textAnchor="middle" fill="currentColor">{n0(a)}</text></g>;
            })}
            <text x={4} y={126} fontSize={7.5} fill="currentColor">Light bars: no pack · dark bars: with {s.pack} {wUnit}</text>
          </svg>
        </div>
        <div className="max-w-xl">
          <h2 className="text-base font-semibold">Weekly rucking plan</h2>
          <div className="mt-3 max-w-[12rem]"><Field id="wk" label="Rucks per week" value={s.wk} onChange={(v) => set("wk", v)} min={0} inputMode="numeric" /></div>
          {Number(s.wk) > 0 && Number(s.wk) <= 14 && <p className="mt-2 text-sm" data-testid="weekly">{s.wk} rucks like this burn about <strong>{n0(r.total * Number(s.wk))} kcal a week</strong> ({n0(r.extra * Number(s.wk))} kcal more than walking the same routes without the pack) and cover {n1((us ? r.miles : r.km) * Number(s.wk))} {dUnit}.</p>}
        </div>
      </>}
    </div>
  );
}
