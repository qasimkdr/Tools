"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { RANGES, bsaDuBois, bsaMosteller, co, fick, flag, o2Content, type Flag } from "@/lib/cardiac";

const f = (x: number, d = 2) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US", { maximumFractionDigits: d }) : "–");
const badge = (fl: Flag) => <span className={`ml-1 rounded px-1.5 py-0.5 text-xs font-semibold ${fl === "normal" ? "bg-[var(--surface-2)]" : "bg-amber-100 text-amber-900"}`}>{fl}</span>;
type Mode = "hrsv" | "vol" | "fick";

export default function CardiacOutputCalculator() {
  const [s, set] = useUrlState({ m: "hrsv", hr: "72", sv: "70", edv: "120", esv: "50", vo2: "", hb: "15", sa: "98", sv2: "75", pa: "95", pv: "40", k: "1.34", u: "metric", ht: "175", wt: "75", bsa: "mos" });
  const mode = (["hrsv", "vol", "fick"].includes(s.m) ? s.m : "hrsv") as Mode;
  const metric = s.u !== "us";
  const cm = metric ? Number(s.ht) : Number(s.ht) * 2.54, kg = metric ? Number(s.wt) : Number(s.wt) * 0.45359237;
  const bsa = cm > 0 && kg > 0 ? (s.bsa === "dub" ? bsaDuBois(cm, kg) : bsaMosteller(cm, kg)) : NaN;
  const hr = Number(s.hr);
  const edv = Number(s.edv), esv = Number(s.esv);
  const sv = mode === "vol" ? edv - esv : Number(s.sv);
  const k = s.k === "1.36" ? 1.36 : 1.34;
  const vo2 = s.vo2 ? Number(s.vo2) : 125 * bsa; // assumed VO2 = 125 mL/min/m² when not measured
  const ca = o2Content(Number(s.hb), Number(s.sa), Number(s.pa) || 0, k), cv = o2Content(Number(s.hb), Number(s.sv2), Number(s.pv) || 0, k);
  const out = mode === "fick" ? fick(vo2, ca, cv) : co(hr, sv);
  const svFick = mode === "fick" && hr > 0 ? (out * 1000) / hr : NaN;
  const ci = out / bsa;
  const ef = mode === "vol" ? (sv / edv) * 100 : NaN;
  const toggle = (u: string) => {
    if ((u === "us") === !metric) return;
    if (u === "us") { set("ht", s.ht ? String(Math.round((Number(s.ht) / 2.54) * 10) / 10) : ""); set("wt", s.wt ? String(Math.round((Number(s.wt) / 0.45359237) * 10) / 10) : ""); }
    else { set("ht", s.ht ? String(Math.round(Number(s.ht) * 2.54 * 10) / 10) : ""); set("wt", s.wt ? String(Math.round(Number(s.wt) * 0.45359237 * 10) / 10) : ""); }
    set("u", u);
  };
  const err = mode !== "fick" && !(hr > 20 && hr < 250) ? "Enter a heart rate in beats per minute." :
    mode === "hrsv" && !(sv > 0 && sv < 300) ? "Enter the stroke volume in mL per beat." :
    mode === "vol" && !(edv > 0 && esv >= 0 && edv > esv) ? "Enter an end-diastolic volume larger than the end-systolic volume (mL)." :
    mode === "fick" && !(Number(s.hb) > 0) ? "Enter hemoglobin in g/dL." :
    mode === "fick" && !(Number(s.sa) > 0 && Number(s.sa) <= 100 && Number(s.sv2) > 0 && Number(s.sv2) < Number(s.sa)) ? "Enter arterial and mixed venous saturations in %, venous lower than arterial." :
    mode === "fick" && !(vo2 > 0) ? "Enter oxygen consumption (VO₂) in mL/min, or height and weight to assume 125 mL/min/m²." : null;
  const fl = flag(out, RANGES.co[0], RANGES.co[1]);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Cardiac output calculator">
        <Segmented label="Method" value={mode} onChange={(v) => set("m", v)} options={[{ id: "hrsv", label: "Heart rate × stroke volume" }, { id: "vol", label: "From EDV and ESV" }, { id: "fick", label: "Fick (oxygen)" }]} />
        {mode !== "fick" && <div className="grid grid-cols-2 gap-3">
          <Field id="hr" label="Heart rate" suffix="bpm" value={s.hr} onChange={(v) => set("hr", v)} min={0} />
          {mode === "hrsv" && <Field id="sv" label="Stroke volume" suffix="mL" value={s.sv} onChange={(v) => set("sv", v)} min={0} hint="Blood pumped per beat" />}
        </div>}
        {mode === "vol" && <div className="grid grid-cols-2 gap-3">
          <Field id="edv" label="End-diastolic volume" suffix="mL" value={s.edv} onChange={(v) => set("edv", v)} min={0} hint="EDV, ventricle full" />
          <Field id="esv" label="End-systolic volume" suffix="mL" value={s.esv} onChange={(v) => set("esv", v)} min={0} hint="ESV, after contraction" />
        </div>}
        {mode === "fick" && <>
          <div className="grid grid-cols-2 gap-3">
            <Field id="vo2" label="VO₂ (optional)" suffix="mL/min" value={s.vo2} onChange={(v) => set("vo2", v)} min={0} hint="Blank: 125 mL/min/m² × BSA" />
            <Field id="hb" label="Hemoglobin" suffix="g/dL" value={s.hb} onChange={(v) => set("hb", v)} min={0} />
            <Field id="sa" label="Arterial SaO₂" suffix="%" value={s.sa} onChange={(v) => set("sa", v)} min={0} />
            <Field id="sv2" label="Mixed venous SvO₂" suffix="%" value={s.sv2} onChange={(v) => set("sv2", v)} min={0} hint="Pulmonary artery sample" />
            <Field id="pa" label="PaO₂ (optional)" suffix="mmHg" value={s.pa} onChange={(v) => set("pa", v)} min={0} />
            <Field id="pv" label="PvO₂ (optional)" suffix="mmHg" value={s.pv} onChange={(v) => set("pv", v)} min={0} />
            <Field id="hr2" label="Heart rate (optional)" suffix="bpm" value={s.hr} onChange={(v) => set("hr", v)} min={0} hint="For stroke volume" />
          </div>
          <Segmented label="Hüfner constant (mL O₂ per g Hb)" value={s.k === "1.36" ? "1.36" : "1.34"} onChange={(v) => set("k", v)} options={[{ id: "1.34", label: "1.34" }, { id: "1.36", label: "1.36" }]} />
        </>}
        <fieldset className="space-y-3">
          <legend className="label">Body size (for cardiac index)</legend>
          <Segmented label="Units" value={metric ? "metric" : "us"} onChange={toggle} options={[{ id: "metric", label: "Metric (cm, kg)" }, { id: "us", label: "Imperial (in, lb)" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="ht" label="Height" suffix={metric ? "cm" : "in"} value={s.ht} onChange={(v) => set("ht", v)} min={0} />
            <Field id="wt" label="Weight" suffix={metric ? "kg" : "lb"} value={s.wt} onChange={(v) => set("wt", v)} min={0} />
          </div>
          <Segmented label="BSA formula" value={s.bsa === "dub" ? "dub" : "mos"} onChange={(v) => set("bsa", v)} options={[{ id: "mos", label: "Mosteller" }, { id: "dub", label: "Du Bois" }]} />
        </fieldset>
      </form>
      <ResultCard error={err} label="Cardiac output" value={err ? "–" : <span data-testid="co">{f(out)} L/min</span>}>
        {!err && <>
          <p className="mt-1 text-sm muted">Resting cardiac output is usually 4–8 L/min: this is {badge(fl)}</p>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <Stat k="Cardiac index" v={<span data-testid="ci">{Number.isFinite(ci) ? <>{f(ci)} L/min/m²{badge(flag(ci, RANGES.ci[0], RANGES.ci[1]))}</> : "add height and weight"}</span>} />
            <Stat k="Body surface area" v={<span data-testid="bsa">{Number.isFinite(bsa) ? `${f(bsa)} m²` : "–"}</span>} />
            {mode !== "fick" && <Stat k="Stroke volume" v={<span data-testid="sv">{f(sv, 1)} mL{badge(flag(sv, RANGES.sv[0], RANGES.sv[1]))}</span>} />}
            {mode === "fick" && Number.isFinite(svFick) && <Stat k="Stroke volume (CO ÷ HR)" v={`${f(svFick, 1)} mL`} />}
            {(mode !== "fick" || Number.isFinite(svFick)) && Number.isFinite(bsa) && <Stat k="Stroke volume index" v={`${f((mode === "fick" ? svFick : sv) / bsa, 1)} mL/m²`} />}
            {mode === "vol" && <Stat k="Ejection fraction" v={<span data-testid="ef">{f(ef, 1)}%{badge(flag(ef, RANGES.ef[0], RANGES.ef[1]))}</span>} />}
            {mode === "fick" && <Stat k="CaO₂ / CvO₂" v={<span data-testid="o2">{f(ca)} / {f(cv)} mL/dL</span>} />}
            {mode === "fick" && <Stat k="O₂ extraction" v={`${f(((ca - cv) / ca) * 100, 1)}%`} />}
            <Stat k="Cardiac output (mL/min)" v={`${f(out * 1000, 0)} mL/min`} />
          </dl>
          <details className="mt-3" open>
            <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
              {mode === "vol" && <li>Stroke volume = EDV − ESV = {edv} − {esv} = {f(sv, 1)} mL; EF = {f(sv, 1)} ÷ {edv} = {f(ef, 1)}%</li>}
              {mode !== "fick" && <li>CO = HR × SV = {hr} × {f(sv, 1)} mL = {f(hr * sv, 0)} mL/min = {f(out)} L/min</li>}
              {mode === "fick" && <>
                <li>CaO₂ = {k} × {s.hb} × {Number(s.sa) / 100} + 0.003 × {Number(s.pa) || 0} = {f(ca)} mL/dL</li>
                <li>CvO₂ = {k} × {s.hb} × {Number(s.sv2) / 100} + 0.003 × {Number(s.pv) || 0} = {f(cv)} mL/dL</li>
                <li>VO₂ = {s.vo2 ? `${s.vo2} mL/min (measured)` : `125 × ${f(bsa)} m² = ${f(vo2, 0)} mL/min (assumed)`}</li>
                <li>CO = VO₂ ÷ ((CaO₂ − CvO₂) × 10) = {f(vo2, 0)} ÷ ({f(ca - cv)} × 10) = {f(out)} L/min</li>
              </>}
              {Number.isFinite(bsa) && <li>BSA ({s.bsa === "dub" ? "Du Bois" : "Mosteller"}) = {f(bsa)} m²; CI = {f(out)} ÷ {f(bsa)} = {f(ci)} L/min/m²</li>}
            </ol>
          </details>
          <p className="mt-3 text-xs subtle">For learning and checking calculations only, not for diagnosis or treatment. Reference ranges vary by source, age and activity. {mode === "fick" && !s.vo2 ? "An assumed VO₂ can differ from the measured value by more than 25% (about 1 in 5 adults in one study), so a measured VO₂ is more accurate." : ""}</p>
        </>}
      </ResultCard>
    </div>
  );
}
