"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { C, L_PER_FT3, PORT_SPEED_LIMIT, cutList, grossVolume, portArea, portVelocity, qtcFor, sealedAlign, solvePort, ventedAlign, wedgeVolume, type Port } from "@/lib/subBox";

const r = (x: number, d = 2) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");

export default function SubwooferBoxCalculator() {
  const [s, set] = useUrlState({ m: "dims", u: "in", shp: "box", w: "32", h: "15", d: "15", d2: "10", t: "0.75", myb: "", disp: "0.1", nsub: "1", brace: "0", type: "ported", pk: "round", pd: "4", pw: "2", ph: "13.5", pn: "1", fb: "34", fl: "1", sd: "", xm: "", vas: "50", qts: "0.4", fs: "30", qtc: "0.707" });
  const imp = s.u !== "cm";
  const L = imp ? 0.0254 : 0.01; // metres per length unit
  const V = imp ? L_PER_FT3 / 1000 : 0.001; // m³ per volume unit (ft³ or L)
  const vUnit = imp ? "ft³" : "L", lUnit = imp ? "in" : "cm";
  const dims = { w: Number(s.w), h: Number(s.h), d: Number(s.d), t: Number(s.t) };
  const wedge = s.shp === "wedge";
  const d2 = Number(s.d2);
  const grossRaw = wedge ? wedgeVolume(dims.w, dims.h, dims.d, d2, dims.t) : grossVolume(dims);
  const gross = grossRaw * L ** 3; // m³
  const other = ((Number(s.disp) || 0) * Math.max(1, Math.round(Number(s.nsub) || 1)) + (Number(s.brace) || 0)) * V;
  const ported = s.type === "ported";
  const pn = Math.max(1, Math.round(Number(s.pn) || 1));
  const port: Port = s.pk === "slot" ? { kind: "slot", w: Number(s.pw) * L, h: Number(s.ph) * L, n: pn } : { kind: "round", dia: Number(s.pd) * L, n: pn };
  const fb = Number(s.fb), k = s.fl === "2" ? 0.85 : 0.732;
  const dimErr = !(dims.w > 0 && dims.h > 0 && dims.d > 0) || (wedge && !(d2 > 0)) ? wedge ? "Enter the outside width, height and both depths." : "Enter the outside width, height and depth." : !(dims.t > 0) ? "Enter the wall (board) thickness." : !(gross > 0) ? "The walls are thicker than the box: check the dimensions." : !(gross - other > 0) ? "Driver and bracing displacement are larger than the box." : null;
  const portErr = ported && !dimErr ? (!(portArea(port) > 0) ? "Enter the port size." : !(fb >= 10 && fb <= 120) ? "Enter a tuning frequency between 10 and 120 Hz." : null) : null;
  const sol = ported && !dimErr && !portErr ? solvePort(port, gross, other, fb, k) : null;
  const fitErr = ported && !dimErr && !portErr && !sol ? "That port can't reach this tuning in this box (length would be zero or negative). Use a smaller port area, a lower tuning or a bigger box." : null;
  const net = ported ? sol?.net ?? NaN : gross - other;
  const sd = Number(s.sd) * 1e-4, xm = Number(s.xm) * 1e-3;
  const vel = sol && sd > 0 && xm > 0 ? portVelocity(sd, xm, fb, portArea(port)) : NaN;
  const ts = { vas: Number(s.vas), qts: Number(s.qts), fs: Number(s.fs), qtc: Number(s.qtc) };
  const tsErr = !(ts.vas > 0) ? "Enter Vas in liters (from the speaker's spec sheet)." : !(ts.qts > 0 && ts.qts < 2) ? "Enter Qts (typically 0.2–1.0)." : !(ts.fs > 5 && ts.fs < 300) ? "Enter Fs in Hz." : null;
  const sealed = !tsErr ? sealedAlign(ts.vas, ts.qts, ts.fs, ts.qtc) : null;
  const vented = !tsErr ? ventedAlign(ts.vas, ts.qts, ts.fs) : null;
  const ebp = ts.fs / ts.qts;
  const myb = Number(s.myb);
  const myQtc = !tsErr && myb > 0 ? qtcFor(ts.vas, ts.qts, myb) : NaN;
  const myFc = myQtc * ts.fs / ts.qts;
  const err = s.m === "ts" ? tsErr : dimErr || portErr || fitErr;
  const toggle = (u: string) => {
    if (u === s.u) return;
    const f = u === "cm" ? 2.54 : 1 / 2.54, fv = u === "cm" ? L_PER_FT3 : 1 / L_PER_FT3;
    const c = (x: string, k2: number) => (x === "" ? "" : String(Math.round(Number(x) * k2 * 100) / 100));
    set("u", u); ["w", "h", "d", "d2", "t", "pd", "pw", "ph"].forEach((key) => set(key as "w", c(s[key as "w"], f))); set("disp", c(s.disp, fv)); set("brace", c(s.brace, fv));
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Subwoofer box calculator">
          <Segmented label="Calculate" value={s.m === "ts" ? "ts" : "dims"} onChange={(v) => set("m", v)} options={[{ id: "dims", label: "Box volume & port" }, { id: "ts", label: "Box size from speaker specs" }]} />
          {s.m !== "ts" ? <>
            <Segmented label="Units" value={imp ? "in" : "cm"} onChange={toggle} options={[{ id: "in", label: "Imperial (in, ft³)" }, { id: "cm", label: "Metric (cm, L)" }]} />
            <Segmented label="Box shape" value={wedge ? "wedge" : "box"} onChange={(v) => set("shp", v)} options={[{ id: "box", label: "Rectangular" }, { id: "wedge", label: "Wedge (sloped front)" }]} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Field id="w" label="Width (outside)" suffix={lUnit} value={s.w} onChange={(v) => set("w", v)} min={0} />
              <Field id="h" label="Height" suffix={lUnit} value={s.h} onChange={(v) => set("h", v)} min={0} />
              <Field id="d" label={wedge ? "Bottom depth" : "Depth"} suffix={lUnit} value={s.d} onChange={(v) => set("d", v)} min={0} />
              {wedge && <Field id="d2" label="Top depth" suffix={lUnit} value={s.d2} onChange={(v) => set("d2", v)} min={0} />}
              <Field id="t" label="Board thickness" suffix={lUnit} value={s.t} onChange={(v) => set("t", v)} min={0} hint={imp ? "3/4 in MDF = 0.75" : "18 mm = 1.8"} />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Field id="disp" label="Sub displacement (each)" suffix={vUnit} value={s.disp} onChange={(v) => set("disp", v)} min={0} hint="Spec sheet" />
              <Field id="nsub" label="Number of subs" value={s.nsub} onChange={(v) => set("nsub", v)} min={1} inputMode="numeric" />
              <Field id="brace" label="Bracing" suffix={vUnit} value={s.brace} onChange={(v) => set("brace", v)} min={0} />
            </div>
            <Segmented label="Enclosure" value={ported ? "ported" : "sealed"} onChange={(v) => set("type", v)} options={[{ id: "sealed", label: "Sealed" }, { id: "ported", label: "Ported (vented)" }]} />
            {ported && <>
              <Segmented label="Port type" value={s.pk === "slot" ? "slot" : "round"} onChange={(v) => set("pk", v)} options={[{ id: "round", label: "Round (tube)" }, { id: "slot", label: "Slot" }]} />
              <div className="grid grid-cols-3 gap-3">
                {s.pk === "slot" ? <><Field id="pw" label="Slot width" suffix={lUnit} value={s.pw} onChange={(v) => set("pw", v)} min={0} /><Field id="ph" label="Slot height" suffix={lUnit} value={s.ph} onChange={(v) => set("ph", v)} min={0} /></>
                  : <Field id="pd" label="Port diameter (inside)" suffix={lUnit} value={s.pd} onChange={(v) => set("pd", v)} min={0} />}
                <Field id="pn" label="Number of ports" value={s.pn} onChange={(v) => set("pn", v)} min={1} inputMode="numeric" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field id="fb" label="Tuning frequency" suffix="Hz" value={s.fb} onChange={(v) => set("fb", v)} min={0} hint="Car subs often 30–40 Hz" />
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="fl" className="label">Port ends</label>
                  <select id="fl" className="field" value={s.fl === "2" ? "2" : "1"} onChange={(e) => set("fl", e.target.value)}><option value="1">One flanged (k = 0.732)</option><option value="2">Both flanged (k = 0.85)</option></select>
                </div>
                <Field id="sd" label="Cone area Sd (optional)" suffix="cm²" value={s.sd} onChange={(v) => set("sd", v)} min={0} />
                <Field id="xm" label="Xmax (optional)" suffix="mm" value={s.xm} onChange={(v) => set("xm", v)} min={0} hint="For port air speed" />
              </div>
            </>}
          </> : <>
            <p className="text-sm muted">Enter the Thiele/Small parameters from your subwoofer&apos;s spec sheet.</p>
            <div className="grid grid-cols-2 gap-3">
              <Field id="vas" label="Vas" suffix="L" value={s.vas} onChange={(v) => set("vas", v)} min={0} />
              <Field id="qts" label="Qts" value={s.qts} onChange={(v) => set("qts", v)} min={0} />
              <Field id="fs" label="Fs" suffix="Hz" value={s.fs} onChange={(v) => set("fs", v)} min={0} />
              <Field id="qtc" label="Target Qtc (sealed)" value={s.qtc} onChange={(v) => set("qtc", v)} min={0} hint="0.707 = flattest; higher = punchier, smaller box" />
              <Field id="myb" label="Your sealed box (optional)" suffix="L" value={s.myb} onChange={(v) => set("myb", v)} min={0} hint="Net volume → its Qtc" />
            </div>
          </>}
        </form>
        {s.m !== "ts" ? (
          <ResultCard error={err} label={`Net internal volume (${ported ? "ported" : "sealed"})`} value={err ? "–" : <span data-testid="net">{r(net / V)} {vUnit}</span>}>
            {!err && <>
              <p className="mt-1 text-sm muted">{imp ? `${r((net / V) * L_PER_FT3, 1)} L` : `${r(net / V / L_PER_FT3)} ft³`} after subtracting walls{other > 0 ? ", driver/bracing displacement" : ""}{ported ? " and the port" : ""}.</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="Gross internal volume" v={<span data-testid="gross">{r(gross / V)} {vUnit}</span>} />
                <Stat k="Displacement removed" v={`${r(other / V)} ${vUnit}`} />
                {ported && sol && <>
                  <Stat k={`Port length${pn > 1 ? " (each)" : ""}`} v={<span data-testid="portlen">{r(sol.len / L, 1)} {lUnit}</span>} />
                  <Stat k="Port volume" v={`${r(sol.portVol / V, 3)} ${vUnit}`} />
                  <Stat k="Port area (total)" v={`${r(portArea(port) / L ** 2, 1)} ${lUnit}²`} />
                  <Stat k="Tuning" v={`${fb} Hz`} />
                  {Number.isFinite(vel) && <Stat k="Peak port air speed" v={<span data-testid="vel">{r(vel, 1)} m/s ({r((vel / C) * 100, 1)}% of sound){vel > PORT_SPEED_LIMIT ? " ⚠ may chuff" : " ✓"}</span>} />}
                </>}
              </dl>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  <li>Inside: ({s.w} − 2×{s.t}) × ({s.h} − 2×{s.t}) × {wedge ? `average of (${s.d} − 2×${s.t}) and (${s.d2} − 2×${s.t})` : `(${s.d} − 2×${s.t})`} = {r(grossRaw, 1)} {lUnit}³ = {r(gross / V)} {vUnit}</li>
                  {other > 0 && <li>Minus displacement: {r(gross / V)} − {r(other / V)} = {r((gross - other) / V)} {vUnit}</li>}
                  {ported && sol && <>
                    <li>Effective port length L<sub>eff</sub> = c² × A ÷ (4π² × F<sub>b</sub>² × V<sub>b</sub>) with c = 343 m/s, A = {r(portArea(port) * 1e4, 1)} cm², V<sub>b</sub> = {r(sol.net * 1000, 1)} L</li>
                    <li>Physical length = L<sub>eff</sub> − {k} × {r((port.kind === "round" ? port.dia : Math.sqrt((4 * port.w * port.h) / Math.PI)) / L, 2)} {lUnit} = {r(sol.len / L, 1)} {lUnit} (net volume recalculated after the port&apos;s own volume)</li>
                  </>}
                </ol>
              </details>
            </>}
          </ResultCard>
        ) : (
          <ResultCard error={err} label="Recommended box volume" value={err ? "–" : <span data-testid="tsbox">{sealed ? `${r(sealed.vb, 1)} L sealed` : "—"} · {vented ? `${r(vented.vb, 1)} L ported` : ""}</span>}>
            {!err && vented && <>
              <p className="mt-1 text-sm muted">EBP = Fs ÷ Qts = {r(ebp, 0)}. Rule of thumb: {ebp < 50 ? "under 50 favors a sealed box" : ebp > 100 ? "over 100 favors a ported box" : "50–100 can work either way"}.</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                {sealed ? <>
                  <Stat k="Sealed volume" v={`${r(sealed.vb, 1)} L (${r(sealed.vb / L_PER_FT3)} ft³)`} />
                  <Stat k="Sealed Fc / F3" v={`${r(sealed.fc, 1)} / ${r(sealed.f3, 1)} Hz`} />
                </> : <Stat k="Sealed" v={`Target Qtc must be above Qts (${ts.qts})`} />}
                {Number.isFinite(myQtc) && <Stat k={`Your ${myb} L sealed box`} v={<span data-testid="myqtc">Qtc {r(myQtc)} · Fc {r(myFc, 1)} Hz</span>} />}
                <Stat k="Ported volume" v={<span data-testid="vb">{r(vented.vb, 1)} L ({r(vented.vb / L_PER_FT3)} ft³)</span>} />
                <Stat k="Ported tuning Fb" v={<span data-testid="fbv">{r(vented.fb, 1)} Hz</span>} />
                <Stat k="Ported F3" v={`${r(vented.f3, 1)} Hz`} />
              </dl>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Formulas used</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  {sealed && <li>Sealed: Vb = Vas ÷ ((Qtc ÷ Qts)² − 1) = {ts.vas} ÷ (({ts.qtc} ÷ {ts.qts})² − 1) = {r(sealed.vb, 1)} L; Fc = Fs × Qtc ÷ Qts = {r(sealed.fc, 1)} Hz</li>}
                  <li>Ported (Keele): Vb = 15 × Vas × Qts^2.87 = {r(vented.vb, 1)} L; Fb = 0.42 × Fs × Qts^−0.9 = {r(vented.fb, 1)} Hz; F3 = 0.26 × Fs × Qts^−1.4 = {r(vented.f3, 1)} Hz</li>
                </ol>
              </details>
              <p className="mt-3 text-xs subtle">These classic alignments are starting points; manufacturer recommendations and box simulation software take priority.</p>
            </>}
          </ResultCard>
        )}
      </div>
      {s.m !== "ts" && !dimErr && !wedge && <div>
        <h2 className="text-base font-semibold">Cut list ({lUnit}, butt joints)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="cuts">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Panel</th><th className="px-3">Qty</th><th className="px-3">Size</th></tr></thead>
            <tbody>{cutList(dims).map((c) => <tr key={c.part} className="border-t border-[var(--border)]"><td className="px-3 py-1">{c.part}</td><td className="px-3">{c.qty}</td><td className="px-3">{r(c.a)} × {r(c.b)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Front and back are full size; top and bottom fit between them; sides fit inside all four. Add a second baffle or bracing? Enter their volume as bracing.</p>
      </div>}
    </div>
  );
}
