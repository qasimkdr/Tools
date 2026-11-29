"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { DIST, SPEED, averageSpeed, fmtTime, parseTime, type DistUnit, type SpeedUnit } from "@/lib/speed";

const DU = Object.keys(DIST) as DistUnit[], SU = Object.keys(SPEED) as SpeedUnit[];
const r = (x: number, d = 2) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");

export default function SpeedCalculator() {
  const [s, set] = useUrlState({ m: "speed", d: "300", du: "km", t: "5:00:00", v: "60", su: "kmh", start: "", legs: "60,km,1:00:00|60,km,0:30:00" });
  const mode = (["speed", "distance", "time", "avg"].includes(s.m) ? s.m : "speed") as "speed" | "distance" | "time" | "avg";
  const du = (DU.includes(s.du as DistUnit) ? s.du : "km") as DistUnit, su = (SU.includes(s.su as SpeedUnit) ? s.su : "kmh") as SpeedUnit;
  const dM = Number(s.d) * DIST[du].m, tS = parseTime(s.t), vMs = Number(s.v) * SPEED[su].ms;
  const legs = s.legs.split("|").filter(Boolean).slice(0, 12).map((l) => { const [d = "", u = "km", t = ""] = l.split(","); const uu = (DU.includes(u as DistUnit) ? u : "km") as DistUnit; return { d, u: uu, t, m: Number(d) * DIST[uu].m, s: parseTime(t) }; });
  let err: string | null = null, ms = NaN, m = NaN, sec = NaN;
  if (mode === "speed") { err = !(dM > 0) ? "Enter the distance." : !(tS > 0) ? "Enter the time as h:mm:ss, mm:ss or minutes." : null; m = dM; sec = tS; ms = dM / tS; }
  else if (mode === "distance") { err = !(vMs > 0) ? "Enter the speed." : !(tS > 0) ? "Enter the time as h:mm:ss, mm:ss or minutes." : null; ms = vMs; sec = tS; m = vMs * tS; }
  else if (mode === "time") { err = !(vMs > 0) ? "Enter the speed." : !(dM > 0) ? "Enter the distance." : null; ms = vMs; m = dM; sec = dM / vMs; }
  else { const ok = legs.filter((l) => l.m > 0 && l.s > 0); err = ok.length ? (ok.length < legs.length ? "Every leg needs a distance and a time (h:mm:ss)." : null) : "Add at least one leg with a distance and time."; const a = averageSpeed(ok); m = a.m; sec = a.s; ms = a.ms; }
  const main = mode === "speed" || mode === "avg" ? `${r(ms / SPEED[su].ms)} ${SPEED[su].label}` : mode === "distance" ? `${r(m / DIST[du].m)} ${DIST[du].label}` : fmtTime(sec);
  const paceKm = 1000 / ms, paceMi = 1609.344 / ms;
  const startM = s.start.match(/^(\d{1,2}):(\d{2})$/);
  const eta = startM ? (() => { const t0 = Number(startM[1]) * 3600 + Number(startM[2]) * 60 + sec; const days = Math.floor(t0 / 86400), x = t0 % 86400; return `${String(Math.floor(x / 3600)).padStart(2, "0")}:${String(Math.floor((x % 3600) / 60)).padStart(2, "0")}${days ? ` (+${days} day${days > 1 ? "s" : ""})` : ""}`; })() : null;
  const setLeg = (i: number, k: 0 | 1 | 2, v: string) => { const a = legs.map((l) => [l.d, l.u, l.t]); a[i][k] = v.replace(/[,|]/g, ""); set("legs", a.map((x) => x.join(",")).join("|")); };
  const unitSel = (id: string, val: string, opts: string[], labels: Record<string, { label: string }>, key: "du" | "su") => (
    <div><label htmlFor={id} className="label">Unit</label><select id={id} className="field" value={val} onChange={(e) => set(key, e.target.value)}>{opts.map((o) => <option key={o} value={o}>{labels[o].label}</option>)}</select></div>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Speed distance time calculator">
          <Segmented label="Solve for" value={mode} onChange={(v) => set("m", v)} options={[{ id: "speed", label: "Speed" }, { id: "distance", label: "Distance" }, { id: "time", label: "Time" }, { id: "avg", label: "Average speed (legs)" }]} />
          {mode !== "avg" ? <>
            {mode !== "distance" && <div className="grid grid-cols-2 gap-3"><Field id="d" label="Distance" value={s.d} onChange={(v) => set("d", v)} min={0} />{unitSel("du", du, DU, DIST, "du")}</div>}
            {mode !== "speed" && <div className="grid grid-cols-2 gap-3"><Field id="v" label="Speed" value={s.v} onChange={(v) => set("v", v)} min={0} />{unitSel("su", su, SU, SPEED, "su")}</div>}
            {mode !== "time" && <div>
              <label htmlFor="t" className="label">Time</label>
              <input id="t" className="field tabular-nums" inputMode="numeric" value={s.t} onChange={(e) => set("t", e.target.value)} placeholder="h:mm:ss" />
              <p className="mt-1 text-xs subtle">{Number.isFinite(tS) && tS > 0 ? `= ${r(tS / 3600, 4)} hours` : "h:mm:ss, mm:ss, minutes (e.g. 90) or 1.5h"}</p>
            </div>}
            {mode === "speed" && <div className="max-w-[12rem]">{unitSel("su", su, SU, SPEED, "su")}</div>}
            {mode === "distance" && <div className="max-w-[12rem]">{unitSel("du", du, DU, DIST, "du")}</div>}
          </> : <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="legs">
              <thead><tr className="text-left text-xs subtle"><th className="pb-1 pr-2 font-medium">Leg</th><th className="pr-2 font-medium">Distance</th><th className="pr-2 font-medium">Unit</th><th className="font-medium">Time</th></tr></thead>
              <tbody>{legs.map((l, i) => <tr key={i}>
                <td className="pr-2">{i + 1}</td>
                <td className="py-0.5 pr-2"><input aria-label={`Leg ${i + 1} distance`} type="number" min={0} step="any" className="field !py-1.5 w-24" value={l.d} onChange={(e) => setLeg(i, 0, e.target.value)} /></td>
                <td className="pr-2"><select aria-label={`Leg ${i + 1} unit`} className="field !py-1.5" value={l.u} onChange={(e) => setLeg(i, 1, e.target.value)}>{DU.map((u) => <option key={u} value={u}>{u}</option>)}</select></td>
                <td><input aria-label={`Leg ${i + 1} time`} className="field !py-1.5 w-28" value={l.t} onChange={(e) => setLeg(i, 2, e.target.value)} placeholder="h:mm:ss" /></td></tr>)}</tbody>
            </table>
            <div className="mt-2 flex gap-2 text-xs">
              <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("legs", `${s.legs}|,km,`)} disabled={legs.length >= 12}>+ Add leg</button>
              {legs.length > 1 && <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("legs", s.legs.split("|").slice(0, -1).join("|"))}>Remove last</button>}
            </div>
            <div className="mt-3 max-w-[12rem]">{unitSel("su", su, SU, SPEED, "su")}</div>
          </div>}
          <div className="max-w-[12rem]"><label htmlFor="start" className="label">Start time (optional)</label><input id="start" type="time" className="field" value={s.start} onChange={(e) => set("start", e.target.value)} /></div>
        </form>
        <ResultCard error={err} label={mode === "avg" ? "Average speed" : mode === "speed" ? "Speed" : mode === "distance" ? "Distance" : "Time"} value={err ? "–" : <span data-testid="out">{main}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{r(m / 1000, 3)} km ({r(m / 1609.344, 3)} mi) in {fmtTime(sec)}{mode === "avg" ? ` over ${legs.length} legs (total distance ÷ total time)` : ""}.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="km/h" v={<span data-testid="kmh">{r(ms * 3.6)}</span>} />
              <Stat k="mph" v={<span data-testid="mph">{r(ms / 0.44704)}</span>} />
              <Stat k="m/s" v={r(ms)} />
              <Stat k="Knots" v={r(ms / (1852 / 3600))} />
              <Stat k="Pace per km" v={<span data-testid="pacekm">{fmtTime(paceKm)}</span>} />
              <Stat k="Pace per mile" v={fmtTime(paceMi)} />
              {mode !== "time" && <Stat k="Time (hours)" v={`${r(sec / 3600, 3)} h`} />}
              {eta && <Stat k="Arrival time" v={<span data-testid="eta">{eta}</span>} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {mode === "speed" && <li>Speed = distance ÷ time = {s.d} {DIST[du].label} ÷ {r(tS / 3600, 4)} h = {r(Number(s.d) / (tS / 3600), 3)} {du}/h → {main}</li>}
                {mode === "distance" && <li>Distance = speed × time = {s.v} {SPEED[su].label} × {r(tS / 3600, 4)} h = {main}</li>}
                {mode === "time" && <li>Time = distance ÷ speed = {r(dM / 1000, 3)} km ÷ {r(vMs * 3.6, 3)} km/h = {r(sec / 3600, 4)} h = {main}</li>}
                {mode === "avg" && <li>Average = total distance ÷ total time = {r(m / 1000, 3)} km ÷ {r(sec / 3600, 4)} h = {r(ms * 3.6, 3)} km/h (not the average of the leg speeds)</li>}
                <li>Pace = time ÷ distance = {fmtTime(paceKm)} per km</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">Speed conversion table</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">km/h</th><th className="px-3">mph</th><th className="px-3">m/s</th><th className="hidden px-3 sm:table-cell">Pace /km</th></tr></thead>
            <tbody>{[5, 10, 20, 30, 50, 60, 80, 100, 120].map((k) => <tr key={k} className="border-t border-[var(--border)]"><td className="px-3 py-1">{k}</td><td className="px-3">{r(k / 1.609344)}</td><td className="px-3">{r(k / 3.6)}</td><td className="hidden px-3 sm:table-cell">{fmtTime(3600 / k)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
