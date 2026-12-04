"use client";
import { useRef } from "react";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { evaluate, toFtIn, toInFrac, triangle } from "@/lib/feetInch";

const n = (x: number, d = 4) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US", { maximumFractionDigits: d }) : "–");
const KEYS = ["'", '"', "+", "−", "×", "÷", "(", ")", "1/2", "1/4", "1/8", "1/16"];
const ROUND = [{ id: "1", label: "1″" }, { id: "2", label: "1/2″" }, { id: "4", label: "1/4″" }, { id: "8", label: "1/8″" }, { id: "16", label: "1/16″" }, { id: "32", label: "1/32″" }, { id: "64", label: "1/64″" }];
const EXAMPLES = [`10' 6 1/2" + 3' 4 3/4"`, `12' 3" × 4`, `16' − 5' 8 3/8"`, `30' ÷ 16"`, `12' × 14'`, `20' × 10' × 4"`, `3.5 m`];

/** A length typed in any unit; returns inches or NaN. */
function len(src: string): number { const r = evaluate(src); return typeof r !== "string" && r.dim === 1 ? r.v : NaN; }

export default function ConstructionCalculator() {
  const [s, set] = useUrlState({ m: "math", e: `10' 6 1/2" + 3' 4 3/4"`, den: "16", k: "rr", rise: `6'`, run: `12'`, pitch: "6", diag: "" });
  const den = [1, 2, 4, 8, 16, 32, 64].includes(Number(s.den)) ? Number(s.den) : 16;
  const ref = useRef<HTMLInputElement>(null);
  const r = evaluate(s.e);
  const err = s.m === "math" && typeof r === "string" ? r : null;
  const v = typeof r === "string" ? null : r;
  const insert = (k: string) => {
    const el = ref.current; const ins = k === "1/2" || k === "1/4" || k === "1/8" || k === "1/16" ? ` ${k}` : k === "'" || k === '"' ? k : ` ${k} `;
    const pos = el?.selectionStart ?? s.e.length;
    set("e", (s.e.slice(0, pos) + ins + s.e.slice(el?.selectionEnd ?? pos)).replace(/\s{2,}/g, " "));
    requestAnimationFrame(() => { el?.focus(); const p = pos + ins.length; el?.setSelectionRange(p, p); });
  };

  // Right triangle
  const run = len(s.run);
  const rise = s.k === "rp" ? (run * Number(s.pitch)) / 12 : s.k === "dr" ? Math.sqrt(len(s.diag) ** 2 - run ** 2) : len(s.rise);
  const tri = triangle(rise, run);
  const terr = s.m !== "tri" ? null : !(run > 0) ? "Enter the run with a unit, e.g. 12' or 144\"." : s.k === "rp" && !(Number(s.pitch) > 0) ? "Enter the pitch (inches of rise per 12 inches of run)." : s.k === "dr" && !(len(s.diag) > run) ? "Enter a diagonal longer than the run." : !(rise > 0) ? "Enter the rise with a unit, e.g. 6' or 72\"." : null;

  const label = !v ? "Result" : v.dim === 1 ? "Length" : v.dim === 2 ? "Area" : v.dim === 3 ? "Volume" : "Number";
  const main = !v ? "–" : v.dim === 1 ? toFtIn(v.v, den) : v.dim === 2 ? `${n(v.v / 144, 3)} sq ft` : v.dim === 3 ? `${n(v.v / 1728, 3)} cu ft` : n(v.v, 4);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Construction calculator">
        <Segmented label="Calculate" value={s.m === "tri" ? "tri" : "math"} onChange={(x) => set("m", x)} options={[{ id: "math", label: "Feet-inch-fraction math" }, { id: "tri", label: "Rise, run & diagonal" }]} />
        {s.m !== "tri" ? <>
          <div>
            <label htmlFor="e" className="label">Measurements and operations</label>
            <input id="e" ref={ref} className="field font-mono" value={s.e} onChange={(e) => set("e", e.target.value)} autoComplete="off" spellCheck={false} />
            <p className="mt-1 text-xs subtle">Give every length a unit: 10&apos; 6 1/2&quot;, 10ft 6-1/2in, 3.5 m, 120 cm. A number after feet is inches (5&apos; 6). Plain numbers multiply or divide (× 4, ÷ 2).</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {KEYS.map((k) => <button key={k} type="button" onClick={() => insert(k === "−" ? "-" : k)} className="min-w-10 rounded-lg border border-[var(--border)] px-2.5 py-1.5 font-mono text-sm font-semibold">{k}</button>)}
            <button type="button" onClick={() => set("e", "")} className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-sm font-semibold">Clear</button>
          </div>
          <div>
            <span className="label">Examples</span>
            <div className="flex flex-wrap gap-2">{EXAMPLES.map((x) => <button key={x} type="button" onClick={() => set("e", x)} className="rounded-lg border border-[var(--border)] px-2 py-1 font-mono text-xs">{x}</button>)}</div>
          </div>
          <Segmented label="Round fractions to" value={String(den)} onChange={(x) => set("den", x)} options={ROUND} />
        </> : <>
          <Segmented label="I know" value={s.k === "rp" || s.k === "dr" ? s.k : "rr"} onChange={(x) => set("k", x)} options={[{ id: "rr", label: "Rise + run" }, { id: "rp", label: "Run + pitch" }, { id: "dr", label: "Diagonal + run" }]} />
          <div className="grid grid-cols-2 gap-3">
            <div><label htmlFor="run" className="label">Run</label><input id="run" className="field font-mono" value={s.run} onChange={(e) => set("run", e.target.value)} /></div>
            {s.k === "rp" ? <Field id="pitch" label="Pitch" suffix="in / 12" value={s.pitch} onChange={(x) => set("pitch", x)} min={0} />
              : s.k === "dr" ? <div><label htmlFor="diag" className="label">Diagonal</label><input id="diag" className="field font-mono" value={s.diag} onChange={(e) => set("diag", e.target.value)} placeholder={`e.g. 13' 5"`} /></div>
              : <div><label htmlFor="rise" className="label">Rise</label><input id="rise" className="field font-mono" value={s.rise} onChange={(e) => set("rise", e.target.value)} /></div>}
          </div>
          <p className="text-xs subtle">Type lengths with units (12&apos;, 7&apos; 9 1/4&quot;, 3.2 m). Pitch is inches of rise per 12 inches of run.</p>
          <Segmented label="Round fractions to" value={String(den)} onChange={(x) => set("den", x)} options={ROUND} />
        </>}
      </form>
      {s.m !== "tri" ? (
        <ResultCard error={err} label={label} value={err ? "–" : <span data-testid="out">{main}</span>}>
          {v && <>
            <p className="mt-1 text-sm muted font-mono">{s.e}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm" data-testid="conv">
              {v.dim === 1 && <>
                <Stat k="Inches" v={<span data-testid="inches">{toInFrac(v.v, den)}</span>} />
                <Stat k="Decimal feet" v={<span data-testid="dft">{n(v.v / 12)} ft</span>} />
                <Stat k="Decimal inches" v={`${n(v.v)} in`} />
                <Stat k="Yards" v={`${n(v.v / 36)} yd`} />
                <Stat k="Meters" v={<span data-testid="m">{n(v.v * 0.0254)} m</span>} />
                <Stat k="Millimeters" v={`${n(v.v * 25.4, 1)} mm`} />
              </>}
              {v.dim === 2 && <>
                <Stat k="Square inches" v={`${n(v.v, 2)} sq in`} />
                <Stat k="Square yards" v={<span data-testid="sqyd">{n(v.v / 1296, 3)} sq yd</span>} />
                <Stat k="Square meters" v={`${n(v.v * 0.00064516, 3)} m²`} />
                <Stat k="Roofing squares" v={`${n(v.v / 14400, 3)} (100 sq ft)`} />
              </>}
              {v.dim === 3 && <>
                <Stat k="Cubic yards" v={<span data-testid="cuyd">{n(v.v / 46656, 3)} cu yd</span>} />
                <Stat k="Cubic inches" v={`${n(v.v, 1)} cu in`} />
                <Stat k="Cubic meters" v={`${n(v.v * 0.000016387064, 3)} m³`} />
                <Stat k="Board feet" v={`${n(v.v / 144, 2)} bd ft`} />
                <Stat k="US gallons" v={`${n(v.v / 231, 1)} gal`} />
              </>}
              {v.dim === 0 && <>
                <Stat k="Rounded up" v={<span data-testid="ceil">{Math.ceil(v.v - 1e-9)}</span>} />
                <Stat k="Rounded down" v={`${Math.floor(v.v + 1e-9)}`} />
              </>}
            </dl>
            {v.dim === 1 && v.v < 0 && <p className="mt-3 text-xs subtle">The result is negative: the second measurement is longer.</p>}
            {v.dim === 1 && Math.abs(Math.round(v.v * den) / den - v.v) > 1e-9 && <p className="mt-3 text-xs subtle" data-testid="rounded">Rounded to the nearest {den === 1 ? "inch" : `1/${den}″`} (exact: {n(v.v, 5)} in).</p>}
            {v.dim === 0 && <p className="mt-3 text-xs subtle">A length divided by a length is a count, e.g. how many 16″ spaces fit in 30&apos;.</p>}
          </>}
        </ResultCard>
      ) : (
        <ResultCard error={terr} label="Diagonal (hypotenuse)" value={terr ? "–" : <span data-testid="diag">{toFtIn(tri.diag, den)}</span>}>
          {!terr && <>
            <p className="mt-1 text-sm muted">Rise {toFtIn(rise, den)} over a run of {toFtIn(run, den)}.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Rise" v={<span data-testid="rise">{toFtIn(rise, den)}</span>} />
              <Stat k="Run" v={toFtIn(run, den)} />
              <Stat k="Pitch" v={<span data-testid="pitch">{n(tri.pitch, 2)} / 12</span>} />
              <Stat k="Angle" v={<span data-testid="angle">{n(tri.angle, 2)}°</span>} />
              <Stat k="Slope" v={`${n((rise / run) * 100, 2)}%`} />
              <Stat k="Diagonal (decimal)" v={`${n(tri.diag / 12)} ft`} />
            </dl>
            {(() => { const W = 240, H = Math.max(30, Math.min(150, (W * rise) / run)), w = H === 150 ? (150 * run) / rise : W; return (
              <svg viewBox={`0 0 ${w + 90} ${H + 40}`} className="mt-3 w-full max-w-sm" role="img" aria-label="Right triangle with rise, run and diagonal">
                <polygon points={`20,${H + 15} ${w + 20},${H + 15} ${w + 20},15`} fill="var(--surface-2)" stroke="var(--color-brand-600)" strokeWidth="2" />
                <text x={(w + 40) / 2} y={H + 32} fontSize="11" textAnchor="middle" fill="currentColor">run {toFtIn(run, den)}</text>
                <text x={w + 26} y={(H + 30) / 2} fontSize="11" fill="currentColor">rise {toFtIn(rise, den)}</text>
                <text x={(w + 40) / 2 - 10} y={(H + 30) / 2 - 6} fontSize="11" textAnchor="end" fill="currentColor">{toFtIn(tri.diag, den)}</text>
                <text x="34" y={H + 10} fontSize="10" fill="currentColor">{n(tri.angle, 1)}°</text>
              </svg>); })()}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {s.k === "rp" && <li>Rise = run × pitch ÷ 12 = {n(run)} × {s.pitch} ÷ 12 = {n(rise)} in</li>}
                {s.k === "dr" && <li>Rise = √(diagonal² − run²) = {n(rise)} in</li>}
                <li>Diagonal = √(rise² + run²) = √({n(rise, 2)}² + {n(run, 2)}²) = {n(tri.diag)} in</li>
                <li>Angle = atan(rise ÷ run) = {n(tri.angle, 2)}°; pitch = rise ÷ run × 12 = {n(tri.pitch, 2)}/12</li>
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">For square corners, the 3-4-5 rule is the same math: a 6&apos; and 8&apos; leg give a 10&apos; diagonal.</p>
          </>}
        </ResultCard>
      )}
    </div>
  );
}
