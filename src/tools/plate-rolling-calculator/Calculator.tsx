"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { LB_PER_KG, MATERIALS, blankLength, diaFromLength, neutralDia, plateMassKg, type DiaRef, type MaterialId } from "@/lib/plateRoll";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const MATS = Object.keys(MATERIALS) as MaterialId[];

export default function PlateRollingCalculator() {
  const [s, set] = useUrlState({ m: "len", u: "mm", d: "1000", ref: "id", t: "10", k: "0.5", ang: "360", allow: "0", w: "1500", mat: "steel", stock: "", len: "3173" });
  const mm = s.u !== "in";
  const toMm = mm ? 1 : 25.4, lU = mm ? "mm" : "in";
  const D = Number(s.d), t = Number(s.t), k = Number(s.k), ang = Number(s.ang), allow = Number(s.allow) || 0, w = Number(s.w), stock = Number(s.stock);
  const ref = (["id", "od", "mean"].includes(s.ref) ? s.ref : "id") as DiaRef;
  const mat = (MATS.includes(s.mat as MaterialId) ? s.mat : "steel") as MaterialId;
  const rev = s.m === "dia";
  const L = Number(s.len);
  const baseErr = !(t > 0) ? "Enter the plate thickness." : !(k >= 0 && k <= 1) ? "K-factor must be between 0 and 1 (0.5 = mid-thickness)." : !(ang > 0 && ang <= 360) ? "Enter an arc angle from 1° to 360°." : null;
  const err = baseErr ?? (rev ? (!(L > 0) ? "Enter the plate length." : null) : !(D > 0) ? "Enter the cylinder diameter." : ref === "id" || neutralDia(D, ref, t, k) > 0 ? null : "The thickness is too large for that diameter.");
  const nd = rev ? diaFromLength(L - allow, ang) : neutralDia(D, ref, t, k);
  const blank = rev ? L : blankLength(nd, ang) + allow;
  const idD = nd - 2 * k * t, odD = nd + 2 * (1 - k) * t;
  const massKg = w > 0 ? plateMassKg(blank * toMm, w * toMm, t * toMm, MATERIALS[mat].rho) : NaN;
  const plates = stock > 0 ? Math.ceil(blank / stock - 1e-9) : NaN;
  const toggle = (u: string) => {
    if (u === s.u) return;
    const f = u === "in" ? 1 / 25.4 : 25.4, c = (x: string, dp: number) => (x === "" ? "" : String(Math.round(Number(x) * f * 10 ** dp) / 10 ** dp));
    set("u", u); set("d", c(s.d, 3)); set("t", c(s.t, 4)); set("allow", c(s.allow, 3)); set("w", c(s.w, 3)); set("stock", c(s.stock, 3)); set("len", c(s.len, 3));
  };
  const sizes = [6, 8, 10, 12, 16, 20, 25];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Plate rolling calculator">
          <Segmented label="Calculate" value={rev ? "dia" : "len"} onChange={(v) => set("m", v)} options={[{ id: "len", label: "Blank length from diameter" }, { id: "dia", label: "Diameter from plate length" }]} />
          <Segmented label="Units" value={mm ? "mm" : "in"} onChange={toggle} options={[{ id: "mm", label: "Metric (mm)" }, { id: "in", label: "Imperial (in)" }]} />
          <div className="grid grid-cols-2 gap-3">
            {rev ? <Field id="len" label="Plate length" suffix={lU} value={s.len} onChange={(v) => set("len", v)} min={0} />
              : <>
                <Field id="d" label="Cylinder diameter" suffix={lU} value={s.d} onChange={(v) => set("d", v)} min={0} />
                <div>
                  <label htmlFor="ref" className="label">Diameter measured to</label>
                  <select id="ref" className="field" value={ref} onChange={(e) => set("ref", e.target.value)}><option value="id">Inside (ID)</option><option value="od">Outside (OD)</option><option value="mean">Centerline (mean)</option></select>
                </div>
              </>}
            <Field id="t" label="Plate thickness" suffix={lU} value={s.t} onChange={(v) => set("t", v)} min={0} />
            <Field id="k" label="K-factor (neutral axis)" value={s.k} onChange={(v) => set("k", v)} min={0} hint="0.5 = mid-thickness (usual for rolling)" />
            <Field id="ang" label="Arc angle" suffix="°" value={s.ang} onChange={(v) => set("ang", v)} min={0} hint="360 = full cylinder; 180 = half" />
            <Field id="allow" label="Weld / trim allowance" suffix={lU} value={s.allow} onChange={(v) => set("allow", v)} min={0} hint="Added to the blank" />
          </div>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Weight and stock (optional)</legend>
            <Field id="w" label="Plate width (cylinder height)" suffix={lU} value={s.w} onChange={(v) => set("w", v)} min={0} />
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="mat" className="label">Material</label>
              <select id="mat" className="field" value={mat} onChange={(e) => set("mat", e.target.value)}>{MATS.map((m2) => <option key={m2} value={m2}>{MATERIALS[m2].label}</option>)}</select>
            </div>
            <Field id="stock" label="Stock plate length" suffix={lU} value={s.stock} onChange={(v) => set("stock", v)} min={0} hint="Splits the shell into plates" />
          </fieldset>
        </form>
        <ResultCard error={err} label={rev ? "Rolled diameter (centerline)" : "Blank (cut) length"} value={err ? "–" : <span data-testid="out">{rev ? `${r(nd, mm ? 1 : 3)} ${lU}` : `${r(blank, mm ? 1 : 3)} ${lU}`}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{rev ? `${r(L, mm ? 0 : 2)} ${lU} rolled ${ang < 360 ? `through ${ang}°` : "into a full cylinder"}.` : `Measured on the neutral axis (diameter ${r(nd, mm ? 1 : 3)} ${lU})${allow ? `, plus ${allow} ${lU} allowance` : ""}.`}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Inside diameter" v={<span data-testid="id">{r(idD, mm ? 1 : 3)} {lU}</span>} />
              <Stat k="Outside diameter" v={<span data-testid="od">{r(odD, mm ? 1 : 3)} {lU}</span>} />
              <Stat k="Inside radius" v={`${r(idD / 2, mm ? 1 : 3)} ${lU}`} />
              <Stat k="Length if cut to ID / OD" v={`${r(blankLength(idD, ang), mm ? 0 : 2)} / ${r(blankLength(odD, ang), mm ? 0 : 2)} ${lU}`} />
              {Number.isFinite(massKg) && <Stat k="Plate weight" v={<span data-testid="mass">{r(massKg, 1)} kg ({r(massKg * LB_PER_KG, 1)} lb)</span>} />}
              {Number.isFinite(plates) && <Stat k="Plates needed" v={<span data-testid="plates">{plates} ({ang >= 360 ? plates : Math.max(0, plates - 1)} seam{(ang >= 360 ? plates : plates - 1) === 1 ? "" : "s"})</span>} />}
              {!rev && <Stat k="Diameter ÷ thickness" v={r(D / t, 0)} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {rev ? <>
                  <li>Neutral-axis diameter = (length{allow ? " − allowance" : ""}) ÷ (π × {ang}/360) = {r(L - allow, 2)} ÷ {r(Math.PI * ang / 360, 5)} = {r(nd, 3)} {lU}</li>
                  <li>ID = {r(nd, 3)} − 2 × {k} × {t} = {r(idD, 3)}; OD = {r(nd, 3)} + 2 × {r(1 - k, 2)} × {t} = {r(odD, 3)} {lU}</li>
                </> : <>
                  <li>Neutral-axis diameter = {ref === "id" ? `ID + 2 × K × t = ${D} + 2 × ${k} × ${t}` : ref === "od" ? `OD − 2 × (1 − K) × t = ${D} − 2 × ${r(1 - k, 2)} × ${t}` : `${D} (already centerline)`} = {r(nd, 3)} {lU}</li>
                  <li>Blank = π × {r(nd, 3)}{ang < 360 ? ` × ${ang}/360` : ""} = {r(blankLength(nd, ang), 2)} {lU}{allow ? ` + ${allow} = ${r(blank, 2)} ${lU}` : ""}</li>
                </>}
                {Number.isFinite(massKg) && <li>Weight = {r(blank, 1)} × {w} × {t} {lU}³ × {MATERIALS[mat].rho} g/cm³ = {r(massKg, 1)} kg</li>}
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">This is the theoretical length. Real plates stretch slightly in the rolls and the ends need pre-bending, so shops often roll a test piece or keep their own data for thick plate.</p>
          </>}
        </ResultCard>
      </div>
      {!err && !rev && <div>
        <h2 className="text-base font-semibold">Blank length for other thicknesses ({ref.toUpperCase()} {D} {lU}{ang < 360 ? `, ${ang}°` : ""})</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full whitespace-nowrap text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Thickness</th><th className="px-3">Blank length</th><th className="px-3">Neutral dia.</th></tr></thead>
            <tbody>{(mm ? sizes : [0.125, 0.1875, 0.25, 0.375, 0.5, 0.75, 1]).map((tt) => { const n2 = neutralDia(D, ref, tt, k); return <tr key={tt} className="border-t border-[var(--border)]"><td className="px-3 py-1">{tt} {lU}</td><td className="px-3">{r(blankLength(n2, ang) + allow, mm ? 1 : 3)} {lU}</td><td className="px-3">{r(n2, mm ? 1 : 3)}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
