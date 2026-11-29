"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { cFor, cascadeFc, fc, rFor, response, si } from "@/lib/rcFilter";

const RU = { "Ω": 1, "kΩ": 1e3, "MΩ": 1e6 } as const;
const CU = { pF: 1e-12, nF: 1e-9, "µF": 1e-6, mF: 1e-3 } as const;
const FU = { Hz: 1, kHz: 1e3, MHz: 1e6 } as const;

export default function RcFilterCalculator() {
  const [s, set] = useUrlState({ m: "fc", t: "low", r: "1", ru: "kΩ", c: "1", cu: "µF", f: "1", fu: "kHz", ft: "", n: "1" });
  const mode = (["fc", "r", "c"].includes(s.m) ? s.m : "fc") as "fc" | "r" | "c";
  const type = s.t === "high" ? "high" : "low";
  const R = Number(s.r) * (RU[s.ru as keyof typeof RU] ?? 1e3), C = Number(s.c) * (CU[s.cu as keyof typeof CU] ?? 1e-6), F = Number(s.f) * (FU[s.fu as keyof typeof FU] ?? 1e3);
  const err = mode !== "r" && !(R > 0) ? "Enter the resistance." : mode !== "c" && !(C > 0) ? "Enter the capacitance." : mode !== "fc" && !(F > 0) ? "Enter the cutoff frequency." : null;
  const fcut = mode === "fc" ? fc(R, C) : F;
  const rr = mode === "r" ? rFor(F, C) : R, cc = mode === "c" ? cFor(F, R) : C;
  const tau = rr * cc;
  const ft = Number(s.ft);
  const atF = ft > 0 ? response(ft, fcut, type) : null;
  const n = Math.min(10, Math.max(1, Math.round(Number(s.n) || 1)));
  const fEff = n > 1 ? cascadeFc(fcut, n, type) : fcut;
  const W = 300, H = 140, lo = Math.log10(fcut) - 2, hi = Math.log10(fcut) + 2;
  const xs = Array.from({ length: 81 }, (_, i) => lo + ((hi - lo) * i) / 80);
  const db = (lf: number) => { const g = response(10 ** lf, fcut, type).mag; return 20 * Math.log10(Math.pow(g, n)); };
  const sx = (lf: number) => 30 + ((lf - lo) / (hi - lo)) * (W - 40), sy = (d: number) => 10 + (-Math.max(-60, d) / 60) * (H - 30);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="RC filter calculator">
          <Segmented label="Filter type" value={type} onChange={(v) => set("t", v)} options={[{ id: "low", label: "Low-pass" }, { id: "high", label: "High-pass" }]} />
          <Segmented label="Solve for" value={mode} onChange={(v) => set("m", v)} options={[{ id: "fc", label: "Cutoff frequency" }, { id: "r", label: "Resistor" }, { id: "c", label: "Capacitor" }]} />
          {mode !== "r" && <div className="grid grid-cols-[1fr_6rem] gap-3"><Field id="r" label="Resistance R" value={s.r} onChange={(v) => set("r", v)} min={0} /><div><label htmlFor="ru" className="label">Unit</label><select id="ru" className="field" value={s.ru} onChange={(e) => set("ru", e.target.value)}>{Object.keys(RU).map((k) => <option key={k}>{k}</option>)}</select></div></div>}
          {mode !== "c" && <div className="grid grid-cols-[1fr_6rem] gap-3"><Field id="c" label="Capacitance C" value={s.c} onChange={(v) => set("c", v)} min={0} /><div><label htmlFor="cu" className="label">Unit</label><select id="cu" className="field" value={s.cu} onChange={(e) => set("cu", e.target.value)}>{Object.keys(CU).map((k) => <option key={k}>{k}</option>)}</select></div></div>}
          {mode !== "fc" && <div className="grid grid-cols-[1fr_6rem] gap-3"><Field id="f" label="Cutoff frequency" value={s.f} onChange={(v) => set("f", v)} min={0} /><div><label htmlFor="fu" className="label">Unit</label><select id="fu" className="field" value={s.fu} onChange={(e) => set("fu", e.target.value)}>{Object.keys(FU).map((k) => <option key={k}>{k}</option>)}</select></div></div>}
          <div className="grid grid-cols-2 gap-3">
            <Field id="ft" label="Check a frequency (optional)" suffix="Hz" value={s.ft} onChange={(v) => set("ft", v)} min={0} hint="Gain and phase there" />
            <Field id="n" label="Identical stages" value={s.n} onChange={(v) => set("n", v)} min={1} inputMode="numeric" hint="Buffered cascade, 1–10" />
          </div>
        </form>
        <ResultCard error={err} label={mode === "fc" ? "Cutoff frequency (−3 dB)" : mode === "r" ? "Resistor needed" : "Capacitor needed"} value={err ? "–" : <span data-testid="out">{mode === "fc" ? si(fcut, "Hz") : mode === "r" ? si(rr, "Ω") : si(cc, "F")}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{type === "low" ? "Passes frequencies below the cutoff and rolls off above it" : "Passes frequencies above the cutoff and rolls off below it"} at 20 dB per decade{n > 1 ? ` per stage (${20 * n} dB/decade for ${n} stages)` : ""}.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Cutoff frequency" v={<span data-testid="fc">{si(fcut, "Hz")}</span>} />
              <Stat k="Time constant τ = RC" v={<span data-testid="tau">{si(tau, "s")}</span>} />
              <Stat k="Angular cutoff ω = 1/RC" v={si(1 / tau, "rad/s")} />
              <Stat k="Rise time (10–90%) ≈ 2.2τ" v={si(2.2 * tau, "s")} />
              {mode !== "fc" && <Stat k={mode === "r" ? "Using C" : "Using R"} v={mode === "r" ? si(cc, "F") : si(rr, "Ω")} />}
              {n > 1 && <Stat k={`−3 dB point of ${n} stages`} v={<span data-testid="feff">{si(fEff, "Hz")}</span>} />}
              {atF && <Stat k={`At ${si(ft, "Hz")}`} v={<span data-testid="atf">{(Math.round(Math.pow(atF.mag, n) * 10000) / 10000)} × ({Math.round(20 * Math.log10(Math.pow(atF.mag, n)) * 100) / 100} dB), phase {Math.round(atF.phase * n * 10) / 10}°</span>} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {mode === "fc" && <li>f<sub>c</sub> = 1 ÷ (2π × R × C) = 1 ÷ (2π × {si(rr, "Ω")} × {si(cc, "F")}) = {si(fcut, "Hz")}</li>}
                {mode === "r" && <li>R = 1 ÷ (2π × f<sub>c</sub> × C) = 1 ÷ (2π × {si(F, "Hz")} × {si(cc, "F")}) = {si(rr, "Ω")}</li>}
                {mode === "c" && <li>C = 1 ÷ (2π × f<sub>c</sub> × R) = 1 ÷ (2π × {si(F, "Hz")} × {si(rr, "Ω")}) = {si(cc, "F")}</li>}
                <li>τ = R × C = {si(tau, "s")}</li>
                {atF && <li>{type === "low" ? "|H| = 1 ÷ √(1 + (f/f_c)²)" : "|H| = (f/f_c) ÷ √(1 + (f/f_c)²)"} with f/f<sub>c</sub> = {Math.round((ft / fcut) * 1000) / 1000}</li>}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {!err && <div>
        <h2 className="text-base font-semibold">Frequency response (Bode magnitude)</h2>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full max-w-xl" role="img" aria-label="Bode plot of the filter's gain in dB against frequency" data-testid="bode">
          {[0, -20, -40, -60].map((d) => <g key={d}><line x1={30} x2={W - 10} y1={sy(d)} y2={sy(d)} stroke="currentColor" strokeOpacity={0.12} /><text x={26} y={sy(d) + 3} fontSize={7} textAnchor="end" fill="currentColor">{d}</text></g>)}
          <line x1={sx(Math.log10(fcut))} x2={sx(Math.log10(fcut))} y1={10} y2={H - 20} stroke="#d97706" strokeDasharray="3 3" />
          <polyline points={xs.map((lf) => `${sx(lf)},${sy(db(lf))}`).join(" ")} fill="none" stroke="var(--color-brand-600)" strokeWidth={2} />
          <text x={30} y={H - 6} fontSize={7} fill="currentColor">{si(10 ** lo, "Hz", 2)}</text>
          <text x={sx(Math.log10(fcut))} y={H - 6} fontSize={7} textAnchor="middle" fill="currentColor">f<tspan dy={2} fontSize={5}>c</tspan></text>
          <text x={W - 10} y={H - 6} fontSize={7} textAnchor="end" fill="currentColor">{si(10 ** hi, "Hz", 2)}</text>
        </svg>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Frequency</th><th className="px-3">Gain</th><th className="px-3">dB</th><th className="px-3">Phase</th></tr></thead>
            <tbody>{[0.01, 0.1, 0.5, 1, 2, 10, 100].map((k) => { const x = response(k * fcut, fcut, type); return <tr key={k} className={`border-t border-[var(--border)] ${k === 1 ? "font-semibold" : ""}`}><td className="px-3 py-1">{si(k * fcut, "Hz", 3)}</td><td className="px-3">{Math.round(Math.pow(x.mag, n) * 1000) / 1000}</td><td className="px-3">{Math.round(20 * Math.log10(Math.pow(x.mag, n)) * 10) / 10}</td><td className="px-3">{Math.round(x.phase * n)}°</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
