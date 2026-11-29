"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { MM_PER_IN, backspacing, compare, frontspacing, offsetFromBackspacing } from "@/lib/wheelOffset";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const sgn = (x: number, d = 1) => `${x > 0.05 ? "+" : ""}${r(x, d)}`;

function Diagram({ cw, cet, nw, net }: { cw: number; cet: number; nw: number; net: number }) {
  // top-down view: hub face at x = 150; inside (suspension) to the left, outside (fender) to the right; 1 in = 12 px
  const px = 12, hub = 150;
  const rect = (w: number, et: number) => { const bs = backspacing(w, et), ow = w + 1; return { x: hub - bs * px, w: ow * px }; };
  const a = rect(cw, cet), b = rect(nw, net);
  return (
    <svg viewBox="0 0 300 110" className="w-full max-w-md" role="img" aria-label="Top view comparing current and new wheel position relative to the hub" data-testid="diagram">
      <line x1={hub} x2={hub} y1={5} y2={100} stroke="currentColor" strokeDasharray="3 3" />
      <text x={hub + 3} y={12} fontSize={8} fill="currentColor">hub face</text>
      <text x={4} y={106} fontSize={8} fill="currentColor">← suspension</text>
      <text x={296} y={106} fontSize={8} textAnchor="end" fill="currentColor">fender →</text>
      <rect x={a.x} y={22} width={a.w} height={26} rx={3} fill="currentColor" fillOpacity={0.15} stroke="currentColor" />
      <text x={a.x + a.w / 2} y={39} fontSize={8} textAnchor="middle" fill="currentColor">current {cw}″ ET{cet}</text>
      <rect x={b.x} y={56} width={b.w} height={26} rx={3} fill="var(--color-brand-500)" fillOpacity={0.3} stroke="var(--color-brand-600)" />
      <text x={b.x + b.w / 2} y={73} fontSize={8} textAnchor="middle" fill="currentColor">new {nw}″ ET{r(net, 0)}</text>
    </svg>
  );
}

export default function RimOffsetCalculator() {
  const [s, set] = useUrlState({ m: "compare", cw: "8", cet: "35", nw: "9", net: "20", sp: "0", w: "8", et: "0", bs: "4.5", dir: "et2bs" });
  const mode = s.m === "convert" ? "convert" : "compare";
  const cw = Number(s.cw), cet = Number(s.cet), nw = Number(s.nw), net = Number(s.net), sp = Number(s.sp) || 0;
  const w = Number(s.w), et = Number(s.et), bs = Number(s.bs);
  const cmpErr = !(cw >= 3 && cw <= 20 && nw >= 3 && nw <= 20) ? "Enter both wheel widths in inches (3–20)." : s.cet === "" || s.net === "" || !Number.isFinite(cet) || !Number.isFinite(net) ? "Enter both offsets in mm (ET; can be negative)." : null;
  const toBs = s.dir !== "bs2et";
  const convErr = !(w >= 3 && w <= 20) ? "Enter the wheel width in inches." : toBs ? (s.et === "" || !Number.isFinite(et) ? "Enter the offset in mm." : null) : !(bs > 0) ? "Enter the backspacing in inches." : null;
  const err = mode === "compare" ? cmpErr : convErr;
  const c = !cmpErr ? compare({ w: cw, et: cet }, { w: nw, et: net, spacer: sp }) : null;
  const etOut = toBs ? et : offsetFromBackspacing(w, bs);
  const bsOut = toBs ? backspacing(w, et) : bs;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Rim offset calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "compare", label: "Compare current vs new" }, { id: "convert", label: "Offset ↔ backspacing" }]} />
          {mode === "compare" ? <>
            <fieldset className="grid grid-cols-2 gap-3">
              <legend className="label">Current wheel</legend>
              <Field id="cw" label="Width" suffix="in" value={s.cw} onChange={(v) => set("cw", v)} min={0} />
              <Field id="cet" label="Offset (ET)" suffix="mm" value={s.cet} onChange={(v) => set("cet", v)} />
            </fieldset>
            <fieldset className="grid grid-cols-3 gap-3">
              <legend className="label">New wheel</legend>
              <Field id="nw" label="Width" suffix="in" value={s.nw} onChange={(v) => set("nw", v)} min={0} />
              <Field id="net" label="Offset (ET)" suffix="mm" value={s.net} onChange={(v) => set("net", v)} />
              <Field id="sp" label="Spacer" suffix="mm" value={s.sp} onChange={(v) => set("sp", v)} min={0} />
            </fieldset>
            <p className="text-xs subtle">Width is the labeled rim width (e.g. 8 in 18×8). Offset is the ET number stamped on the wheel.</p>
          </> : <>
            <Segmented label="Convert" value={toBs ? "et2bs" : "bs2et"} onChange={(v) => set("dir", v)} options={[{ id: "et2bs", label: "Offset → backspacing" }, { id: "bs2et", label: "Backspacing → offset" }]} />
            <div className="grid grid-cols-2 gap-3">
              <Field id="w" label="Wheel width" suffix="in" value={s.w} onChange={(v) => set("w", v)} min={0} />
              {toBs ? <Field id="et" label="Offset (ET)" suffix="mm" value={s.et} onChange={(v) => set("et", v)} /> : <Field id="bs" label="Backspacing" suffix="in" value={s.bs} onChange={(v) => set("bs", v)} min={0} />}
            </div>
          </>}
        </form>
        {mode === "compare" ? (
          <ResultCard error={err} label="Outer edge (poke) change" value={c ? <span data-testid="poke">{sgn(c.outer)} mm</span> : "–"}>
            {c && <>
              <p className="mt-1 text-sm muted">{c.outer > 0.05 ? `The new wheel sticks out ${r(c.outer)} mm more toward the fender` : c.outer < -0.05 ? `The new wheel sits ${r(-c.outer)} mm further in (more tuck)` : "The outer edge stays in the same place"}; the inner edge moves {c.inner > 0.05 ? `${r(c.inner)} mm closer to the suspension` : c.inner < -0.05 ? `${r(-c.inner)} mm away from the suspension` : "nowhere"}.</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="Inner edge (toward suspension)" v={<span data-testid="inner">{sgn(c.inner)} mm</span>} />
                <Stat k="Wheel center moves out" v={`${sgn(c.center)} mm`} />
                <Stat k="Backspacing: current → new" v={<span data-testid="bs">{r(backspacing(cw, cet), 2)} → {r(backspacing(nw, c.etEff), 2)} in</span>} />
                <Stat k="Front spacing: current → new" v={`${r(frontspacing(cw, cet), 2)} → ${r(frontspacing(nw, c.etEff), 2)} in`} />
                {sp > 0 && <Stat k="Effective offset with spacer" v={`ET${r(c.etEff, 0)}`} />}
                <Stat k="Overall width change" v={`${sgn((nw - cw) * MM_PER_IN, 1)} mm`} />
              </dl>
              <div className="mt-3"><Diagram cw={cw} cet={cet} nw={nw} net={c.etEff} /></div>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  <li>Backspacing = (width + 1) ÷ 2 + ET ÷ 25.4 → current {r(backspacing(cw, cet), 3)} in, new {r(backspacing(nw, c.etEff), 3)} in{sp ? ` (ET ${net} − ${sp} mm spacer = ${c.etEff})` : ""}</li>
                  <li>Inner change = (new − current backspacing) × 25.4 = {sgn(c.inner)} mm</li>
                  <li>Front spacing = (width + 1) − backspacing → outer change = {sgn(c.outer)} mm</li>
                </ol>
              </details>
            </>}
          </ResultCard>
        ) : (
          <ResultCard error={err} label={toBs ? "Backspacing" : "Offset (ET)"} value={err ? "–" : <span data-testid="conv">{toBs ? `${r(bsOut, 2)} in` : `${r(etOut, 1)} mm`}</span>}>
            {!err && <>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="Backspacing" v={`${r(bsOut, 3)} in (${r(bsOut * MM_PER_IN, 1)} mm)`} />
                <Stat k="Front spacing" v={`${r(w + 1 - bsOut, 3)} in`} />
                <Stat k="Offset" v={`${r(etOut, 1)} mm (${r(etOut / MM_PER_IN, 3)} in)`} />
                <Stat k="Overall width (with flanges)" v={`${w + 1} in`} />
              </dl>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {toBs ? <li>Backspacing = ({w} + 1) ÷ 2 + {et} ÷ 25.4 = {r(bsOut, 3)} in</li> : <li>Offset = (backspacing − (width + 1) ÷ 2) × 25.4 = ({bs} − {r((w + 1) / 2, 2)}) × 25.4 = {r(etOut, 1)} mm</li>}
              </ol>
            </>}
          </ResultCard>
        )}
      </div>
      <div>
        <h2 className="text-base font-semibold">Offset to backspacing chart ({mode === "convert" ? w : nw}-inch wheel)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="chart">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Offset</th><th className="px-3">Backspacing</th><th className="px-3">Front spacing</th></tr></thead>
            <tbody>{[-44, -25, -12, 0, 12, 20, 35, 45, 55].map((o) => { const ww = mode === "convert" ? w : nw; return <tr key={o} className="border-t border-[var(--border)]"><td className="px-3 py-1">{o > 0 ? "+" : ""}{o} mm</td><td className="px-3">{Number.isFinite(ww) && ww > 0 ? `${r(backspacing(ww, o), 2)} in` : "–"}</td><td className="px-3">{Number.isFinite(ww) && ww > 0 ? `${r(frontspacing(ww, o), 2)} in` : "–"}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
