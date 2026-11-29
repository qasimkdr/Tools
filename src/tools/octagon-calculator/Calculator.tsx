"use client";
import { Field, ResultCard, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { octagon, sideFrom, type Given } from "@/lib/octagon";

const OPTS: { id: Given; label: string }[] = [
  { id: "side", label: "Side length (a)" }, { id: "area", label: "Area" }, { id: "perimeter", label: "Perimeter" }, { id: "apothem", label: "Apothem (inradius)" },
  { id: "circumradius", label: "Circumradius" }, { id: "flats", label: "Width across flats (medium diagonal)" }, { id: "corners", label: "Width across corners (long diagonal)" }, { id: "short", label: "Short diagonal" },
];
const r = (x: number, d = 4) => (Number.isFinite(x) ? Number(x.toFixed(d)).toLocaleString("en-US", { maximumFractionDigits: d }) : "–");

export default function OctagonCalculator() {
  const [s, set] = useUrlState({ g: "side", v: "5", u: "in", cost: "" });
  const g = (OPTS.some((o) => o.id === s.g) ? s.g : "side") as Given;
  const v = Number(s.v), u = s.u.slice(0, 6);
  const err = !(v > 0) ? "Enter a positive value." : null;
  const o = octagon(sideFrom(g, v));
  const cost = Number(s.cost);
  const S = 220, c = S / 2, R = 90;
  const pts = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + (i * Math.PI) / 4; return [c + R * Math.cos(a), c + R * Math.sin(a)]; });

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Octagon calculator">
          <div>
            <label htmlFor="g" className="label">I know the</label>
            <select id="g" className="field" value={g} onChange={(e) => set("g", e.target.value)}>{OPTS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select>
          </div>
          <div className="grid grid-cols-[1fr_6rem] gap-3">
            <Field id="v" label={OPTS.find((x) => x.id === g)!.label} value={s.v} onChange={(x) => set("v", x)} min={0} />
            <div><label htmlFor="u" className="label">Unit</label><input id="u" className="field" value={s.u} onChange={(e) => set("u", e.target.value)} maxLength={6} /></div>
          </div>
          <Field id="cost" label={`Cost per square ${u || "unit"} (optional)`} prefix="$" value={s.cost} onChange={(x) => set("cost", x)} min={0} hint="e.g. decking, tile or flooring" />
          <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto w-full max-w-[220px]" role="img" aria-label="Regular octagon with side, apothem and circumradius marked" data-testid="diagram">
            <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="var(--color-brand-500)" fillOpacity={0.15} stroke="var(--color-brand-600)" strokeWidth={2} />
            <line x1={c} y1={c} x2={c} y2={c + R * Math.cos(Math.PI / 8)} stroke="#d97706" strokeWidth={1.5} />
            <text x={c + 4} y={c + 45} fontSize={10} fill="currentColor">r</text>
            <line x1={c} y1={c} x2={pts[7][0]} y2={pts[7][1]} stroke="currentColor" strokeDasharray="3 3" />
            <text x={(c + pts[7][0]) / 2 + 4} y={(c + pts[7][1]) / 2} fontSize={10} fill="currentColor">R</text>
            <text x={c} y={c + R * Math.cos(Math.PI / 8) + 14} fontSize={10} textAnchor="middle" fill="currentColor">a</text>
          </svg>
        </form>
        <ResultCard error={err} label="Area" value={err ? "–" : <span data-testid="area">{r(o.area)} {u}²</span>}>
          {!err && <>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Side length (a)" v={<span data-testid="side">{r(o.side)} {u}</span>} />
              <Stat k="Perimeter" v={<span data-testid="perim">{r(o.perimeter)} {u}</span>} />
              <Stat k="Apothem / inradius (r)" v={`${r(o.apothem)} ${u}`} />
              <Stat k="Circumradius (R)" v={<span data-testid="R">{r(o.circumradius)} {u}</span>} />
              <Stat k="Width across flats" v={`${r(o.flats)} ${u}`} />
              <Stat k="Width across corners" v={`${r(o.corners)} ${u}`} />
              <Stat k="Short diagonal" v={`${r(o.short)} ${u}`} />
              <Stat k="Interior / central angle" v="135° / 45°" />
              <Stat k="Corner cut from a square (each leg)" v={`${r(o.cornerCut)} ${u}`} />
              <Stat k="Miter angle for a frame" v="22.5°" />
              {cost > 0 && <Stat k="Material cost" v={<span data-testid="cost">${r(o.area * cost, 2)}</span>} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {g !== "side" && <li>Side from {OPTS.find((x) => x.id === g)!.label.toLowerCase()}: a = {g === "area" ? `√(A ÷ (2(1 + √2))) = √(${v} ÷ 4.8284)` : `${v} ÷ ${r(v / o.side, 4)}`} = {r(o.side)} {u}</li>}
                <li>Area = 2(1 + √2) × a² = 4.8284 × {r(o.side)}² = {r(o.area)} {u}²</li>
                <li>Perimeter = 8a = {r(o.perimeter)}; apothem = a(1 + √2) ÷ 2 = {r(o.apothem)}; circumradius = a ÷ (2 sin 22.5°) = {r(o.circumradius)}</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">Octagon sizes table</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Side</th><th className="px-3">Area</th><th className="px-3">Across flats</th><th className="hidden px-3 sm:table-cell">Across corners</th></tr></thead>
            <tbody>{[1, 2, 3, 4, 5, 6, 8, 10, 12].map((a) => { const x = octagon(a); return <tr key={a} className="border-t border-[var(--border)]"><td className="px-3 py-1">{a}</td><td className="px-3">{r(x.area, 2)}</td><td className="px-3">{r(x.flats, 3)}</td><td className="hidden px-3 sm:table-cell">{r(x.corners, 3)}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
