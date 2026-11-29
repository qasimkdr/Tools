"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { order, pieces, sidingArea, type Wall } from "@/lib/siding";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const SAMPLE = "40~9~0|40~9~0|30~9~8|30~9~8";

export default function SidingCalculator() {
  const [s, set] = useUrlState({ u: "ft", walls: SAMPLE, wn: "8", ww: "3", wh: "4", dn: "2", dw: "3", dh: "6.67", other: "", waste: "10", exp: "4", len: "12.5", price: "" });
  const m = s.u === "m", F = m ? 3.28083989501 : 1, U = m ? "m" : "ft", A = (sqft: number) => (m ? sqft / (F * F) : sqft), AU = m ? "m²" : "sq ft";
  const wallsIn: Wall[] = s.walls.split("|").filter(Boolean).slice(0, 12).map((x) => { const [w = "", h = "", g = ""] = x.split("~"); return { w: Number(w) || 0, h: Number(h) || 0, gable: Number(g) || 0 }; });
  const walls: Wall[] = wallsIn.map((x) => ({ w: x.w * F, h: x.h * F, gable: x.gable * F }));
  const win = (Number(s.wn) || 0) * (Number(s.ww) || 0) * (Number(s.wh) || 0) * F * F;
  const door = (Number(s.dn) || 0) * (Number(s.dw) || 0) * (Number(s.dh) || 0) * F * F;
  const openings = win + door + (Number(s.other) || 0) * F * F;
  const a = sidingArea(walls, openings);
  const waste = Number(s.waste) || 0;
  const o = order(a.net, waste);
  const pcs = pieces(o.withWaste, Number(s.exp), Number(s.len));
  const price = Number(s.price);
  const err = !walls.some((x) => x.w > 0 && x.h > 0) ? "Enter at least one wall's width and height." : openings > a.wallArea + a.gableArea ? "Doors and windows add up to more than the wall area." : null;
  const toggle = (u: string) => {
    if (u === s.u) return;
    const f = u === "m" ? 1 / 3.28083989501 : 3.28083989501, c = (x: string) => (x === "" ? "" : String(Math.round(Number(x) * f * 100) / 100));
    set("u", u); set("walls", wallsIn.map((x) => [x.w, x.h, x.gable].map((v) => c(String(v || ""))).join("~")).join("|"));
    (["ww", "wh", "dw", "dh"] as const).forEach((k) => set(k, c(s[k]))); set("other", s.other === "" ? "" : String(Math.round(Number(s.other) * f * f * 100) / 100));
  };
  const setWall = (i: number, k: number, v: string) => { const arr = wallsIn.map((x) => [String(x.w || ""), String(x.h || ""), String(x.gable || "")]); arr[i][k] = v.replace(/[~|]/g, ""); set("walls", arr.map((x) => x.join("~")).join("|")); };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Siding calculator">
          <Segmented label="Units" value={m ? "m" : "ft"} onChange={toggle} options={[{ id: "ft", label: "Imperial (ft, sq ft)" }, { id: "m", label: "Metric (m, m²)" }]} />
          <div className="overflow-x-auto">
            <span className="label">Walls ({m ? "meters" : "feet"})</span>
            <table className="w-full text-sm" data-testid="walls">
              <thead><tr className="text-left text-xs subtle"><th className="pb-1 pr-2 font-medium">Wall</th><th className="pr-2 font-medium">Width</th><th className="pr-2 font-medium">Height</th><th className="font-medium">Gable peak</th></tr></thead>
              <tbody>{wallsIn.map((x, i) => <tr key={i}>
                <td className="pr-2">{i + 1}</td>
                {[0, 1, 2].map((k) => <td key={k} className="py-0.5 pr-2"><input aria-label={`Wall ${i + 1} ${["width", "height", "gable peak height"][k]}`} type="number" min={0} step="any" className="field !py-1.5 w-full min-w-[4.5rem]" value={[x.w, x.h, x.gable][k] || ""} onChange={(e) => setWall(i, k, e.target.value)} /></td>)}
              </tr>)}</tbody>
            </table>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold whitespace-nowrap" onClick={() => set("walls", `${s.walls}|~~`)} disabled={walls.length >= 12}>+ Add wall</button>
              {walls.length > 1 && <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold whitespace-nowrap" onClick={() => set("walls", s.walls.split("|").slice(0, -1).join("|"))}>Remove last</button>}
              <span className="subtle">Gable peak = height of the triangle above the wall (0 if none).</span>
            </div>
          </div>
          <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <legend className="label">Openings to subtract</legend>
            <div className="col-span-2 sm:col-span-1"><Field id="wn" label="Windows" value={s.wn} onChange={(v) => set("wn", v)} min={0} inputMode="numeric" /></div>
            <Field id="ww" label="Window width" suffix={U} value={s.ww} onChange={(v) => set("ww", v)} min={0} />
            <Field id="wh" label="Window height" suffix={U} value={s.wh} onChange={(v) => set("wh", v)} min={0} />
            <div className="col-span-2 sm:col-span-1"><Field id="dn" label="Doors" value={s.dn} onChange={(v) => set("dn", v)} min={0} inputMode="numeric" /></div>
            <Field id="dw" label="Door width" suffix={U} value={s.dw} onChange={(v) => set("dw", v)} min={0} />
            <Field id="dh" label="Door height" suffix={U} value={s.dh} onChange={(v) => set("dh", v)} min={0} />
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <Field id="other" label="Other openings" suffix={AU} value={s.other} onChange={(v) => set("other", v)} min={0} hint="Garage door, vents" />
            <Field id="waste" label="Waste allowance" suffix="%" value={s.waste} onChange={(v) => set("waste", v)} min={0} hint="Often 5–15%; follow your product" />
            <Field id="exp" label="Exposure (reveal)" suffix="in" value={s.exp} onChange={(v) => set("exp", v)} min={0} hint="For lap siding pieces" />
            <Field id="len" label="Piece length" suffix="ft" value={s.len} onChange={(v) => set("len", v)} min={0} />
            <Field id="price" label="Price per square (optional)" prefix="$" value={s.price} onChange={(v) => set("price", v)} min={0} />
          </div>
        </form>
        <ResultCard error={err} label="Siding to order" value={err ? "–" : <span data-testid="squares">{o.squaresRounded} squares</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{r(A(o.withWaste), 1)} {AU} including {waste}% waste ({r(o.squares, 3)} squares; 1 square = 100 sq ft).</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Wall area" v={`${r(A(a.wallArea), 0)} ${AU}`} />
              <Stat k="Gable area" v={`${r(A(a.gableArea), 0)} ${AU}`} />
              <Stat k="Openings" v={`−${r(A(openings), 0)} ${AU}`} />
              <Stat k="Net siding area" v={<span data-testid="net">{r(A(a.net), 0)} {AU}</span>} />
              {Number.isFinite(pcs) && <Stat k={`${s.len} ft pieces at ${s.exp}" exposure`} v={<span data-testid="pieces">{pcs}</span>} />}
              {price > 0 && <Stat k="Material cost" v={<span data-testid="cost">${r(o.squaresRounded * price, 2)}</span>} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Walls: {walls.filter((x) => x.w && x.h).map((x) => `${x.w}×${x.h}`).join(" + ")} = {r(a.wallArea, 0)} sq ft</li>
                {a.gableArea > 0 && <li>Gables: {walls.filter((x) => x.gable > 0).map((x) => `${x.w}×${x.gable}÷2`).join(" + ")} = {r(a.gableArea, 0)} sq ft</li>}
                <li>Openings: windows {r(win, 1)} + doors {r(door, 1)}{Number(s.other) ? ` + other ${s.other}` : ""} = {r(openings, 1)} sq ft</li>
                <li>Net = {r(a.wallArea + a.gableArea, 0)} − {r(openings, 0)} = {r(a.net, 0)} sq ft; × {1 + waste / 100} = {r(o.withWaste, 1)} sq ft → {r(o.squares, 3)} → {o.squaresRounded} squares</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      <p className="text-sm muted">Also plan trim: corner posts for each outside corner, J-channel around windows and doors, starter strip along the bottom and soffit/fascia where needed. Manufacturers&apos; installation guides list exact accessory counts.</p>
    </div>
  );
}
