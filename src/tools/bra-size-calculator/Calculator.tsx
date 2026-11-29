"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { EU_CUPS, UK_CUPS, US_CUPS, euFrom, sisters, usUk } from "@/lib/braSize";

const r = (x: number, d = 1) => (Number.isFinite(x) ? String(Math.round(x * 10 ** d) / 10 ** d) : "–");

export default function BraSizeCalculator() {
  const [s, set] = useUrlState({ u: "in", under: "32", bust: "36", cs: "us", cb: "34", cc: "2" });
  const cm = s.u === "cm";
  const under = Number(s.under), bust = Number(s.bust);
  const uIn = cm ? under / 2.54 : under, bIn = cm ? bust / 2.54 : bust;
  const err = !(uIn >= 22 && uIn <= 60) ? `Enter your underbust (band) measurement: snug around the ribcage just under the bust (${cm ? "56–150 cm" : "22–60 in"}).` : !(bIn > uIn) ? "Bust must be larger than underbust. Measure loosely around the fullest part of the bust." : null;
  const us = err ? null : usUk(uIn, bIn);
  const e = us ? euFrom(us.band, us.idx) : null;
  const toggle = (u: string) => { if (u === s.u) return; const f = u === "cm" ? 2.54 : 1 / 2.54; const c = (x: string) => (x === "" ? "" : String(Math.round(Number(x) * f * 10) / 10)); set("u", u); set("under", c(s.under)); set("bust", c(s.bust)); };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e2) => e2.preventDefault()} aria-label="Bra size calculator">
          <Segmented label="Units" value={cm ? "cm" : "in"} onChange={toggle} options={[{ id: "in", label: "Inches" }, { id: "cm", label: "Centimeters" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="under" label="Underbust (band)" suffix={cm ? "cm" : "in"} value={s.under} onChange={(v) => set("under", v)} min={0} hint="Snug, level, just under the bust" />
            <Field id="bust" label="Bust" suffix={cm ? "cm" : "in"} value={s.bust} onChange={(v) => set("bust", v)} min={0} hint="Loose, around the fullest part" />
          </div>
          <p className="text-xs subtle">Measure in an unpadded bra or none, standing straight with arms down, and keep the tape level all the way round.</p>
        </form>
        <ResultCard error={err} label="Your estimated bra size (US)" value={us ? <span data-testid="us">{us.band}{us.us.split(" ")[0]}</span> : "–"}>
          {us && e && <>
            <p className="mt-1 text-sm muted">Band {us.band} from a {r(uIn)} in underbust; cup {us.us} from a {r(us.diff)} in difference.{us.over ? " Beyond the chart: try a specialist fitter." : ""}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="US" v={`${us.band}${us.us}`} />
              <Stat k="UK" v={<span data-testid="uk">{us.band}{us.uk}</span>} />
              <Stat k="EU" v={<span data-testid="eu">{e.band}{e.cup}</span>} />
              <Stat k="Sister sizes (US)" v={<span data-testid="sisters">{sisters(us.band, us.idx).filter((x) => x.band !== us.band).map((x) => `${x.band}${US_CUPS[x.idx].split(" ")[0]}`).join(", ")}</span>} />
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Band: underbust {r(uIn)} in → nearest even number = {us.band}</li>
                <li>Cup: bust {r(bIn)} − band {us.band} = {r(us.diff)} in → {Math.max(0, Math.round(us.diff))} letter{Math.round(us.diff) === 1 ? "" : "s"} up from AA = {us.us}</li>
                <li>EU: band {us.band} → {e.band} (each 2 in = 5 cm, 32 = 70); cup {us.uk} (UK) → {e.cup} (EU letters run D, E, F… where the UK uses D, DD, E…)</li>
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">Sizes vary between brands and styles, so treat this as a starting point and check the fit: the band should be level and snug on the loosest hook, and the cups should lie smooth without gaps or spilling.</p>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">Convert a bra size between US, UK and EU</h2>
        <div className="mt-3 grid max-w-xl grid-cols-3 gap-3">
          <div><label htmlFor="cs" className="label">Size system</label><select id="cs" className="field" value={s.cs} onChange={(e) => set("cs", e.target.value)}><option value="us">US</option><option value="uk">UK</option><option value="eu">EU</option></select></div>
          <div><label htmlFor="cb" className="label">Band</label><select id="cb" className="field" value={s.cb} onChange={(e) => set("cb", e.target.value)}>{[28, 30, 32, 34, 36, 38, 40, 42, 44].map((b) => <option key={b} value={b}>{s.cs === "eu" ? 70 + ((b - 32) / 2) * 5 : b}</option>)}</select></div>
          <div><label htmlFor="cc" className="label">Cup</label><select id="cc" className="field" value={s.cc} onChange={(e) => set("cc", e.target.value)}>{(s.cs === "uk" ? UK_CUPS : s.cs === "eu" ? EU_CUPS : US_CUPS).map((c, i) => <option key={c} value={i}>{c}</option>)}</select></div>
        </div>
        {(() => { const b = Number(s.cb), i = Math.min(Number(s.cc) || 0, US_CUPS.length - 1); return <p className="mt-2 text-sm" data-testid="convert">US <strong>{b}{US_CUPS[i].split(" ")[0]}</strong> · UK <strong>{b}{UK_CUPS[i]}</strong> · EU <strong>{70 + ((b - 32) / 2) * 5}{EU_CUPS[i]}</strong></p>; })()}
      </div>
      <div>
        <h2 className="text-base font-semibold">Cup size chart (bust minus band)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="cups">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Difference</th><th className="px-3">US</th><th className="px-3">UK</th><th className="px-3">EU</th></tr></thead>
            <tbody>{US_CUPS.slice(0, 11).map((c, i) => <tr key={c} className={`border-t border-[var(--border)] ${us && us.idx === i ? "font-semibold" : ""}`}><td className="px-3 py-1">{i === 0 ? "< 1 in" : `${i} in`}</td><td className="px-3">{c}</td><td className="px-3">{UK_CUPS[i]}</td><td className="px-3">{EU_CUPS[i]}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">US and UK letters match up to DD; after that the UK uses E, F, FF, G… while many US brands use DDD/F, G, H. EU sizes use bands in 5 cm steps (70, 75, 80…) and continue D, E, F, G.</p>
      </div>
      {us && <div>
        <h2 className="text-base font-semibold">Sister sizes</h2>
        <p className="mt-1 text-sm muted">If the band feels too tight or loose, a sister size keeps about the same cup volume.</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="sistertable">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Smaller band</th><th className="px-3">Your size</th><th className="px-3">Larger band</th></tr></thead>
            <tbody><tr className="border-t border-[var(--border)]">{[-2, 0, 2].map((dB) => { const idx = us.idx - dB / 2; return <td key={dB} className={`px-3 py-1 ${dB === 0 ? "font-semibold" : ""}`}>{idx >= 0 && idx < US_CUPS.length && us.band + dB >= 26 ? `${us.band + dB}${US_CUPS[idx].split(" ")[0]}` : "–"}</td>; })}</tr></tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
