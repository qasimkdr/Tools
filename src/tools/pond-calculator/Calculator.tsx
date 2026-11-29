"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { liner, pondVolume, pumpGph, type Shape } from "@/lib/pond";

const r = (x: number, d = 0) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");

export default function PondCalculator() {
  const [s, set] = useUrlState({ u: "ft", sh: "rect", l: "10", w: "8", avg: "", d: "3", ov: "2", turn: "2", price: "" });
  const m = s.u === "m";
  const k = m ? 3.28083989501 : 1; // to feet
  const shape = (["rect", "round", "oval"].includes(s.sh) ? s.sh : "rect") as Shape;
  const l = Number(s.l) * k, w = (shape === "round" ? Number(s.l) : Number(s.w)) * k, d = Number(s.d) * k;
  const avg = (s.avg === "" ? Number(s.d) : Number(s.avg)) * k, ov = (Number(s.ov) || 0) * k;
  const turn = Number(s.turn), price = Number(s.price);
  const err = !(l > 0) ? "Enter the pond's length (or diameter)." : shape !== "round" && !(w > 0) ? "Enter the width." : !(d > 0) ? "Enter the maximum depth." : !(avg > 0 && avg <= d) ? "Average depth must be more than 0 and no more than the maximum depth." : null;
  const v = pondVolume(shape, l, w, avg);
  const ln = liner(l, w, d, ov);
  const U = m ? "m" : "ft";
  const disp = (ft: number, dp = 1) => r(ft / k, dp);
  const areaU = (ft2: number) => r(ft2 / (k * k), 1);
  const toggle = (u: string) => { if (u === s.u) return; const f = u === "m" ? 1 / 3.28083989501 : 3.28083989501; const c = (x: string) => (x === "" ? "" : String(Math.round(Number(x) * f * 100) / 100)); set("u", u); ["l", "w", "avg", "d", "ov"].forEach((key) => set(key as "l", c(s[key as "l"]))); };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Pond calculator">
          <Segmented label="Units" value={m ? "m" : "ft"} onChange={toggle} options={[{ id: "ft", label: "Feet (US gallons)" }, { id: "m", label: "Meters (liters)" }]} />
          <Segmented label="Shape" value={shape} onChange={(v2) => set("sh", v2)} options={[{ id: "rect", label: "Rectangle" }, { id: "round", label: "Round" }, { id: "oval", label: "Oval / irregular" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="l" label={shape === "round" ? "Diameter" : "Length (longest)"} suffix={U} value={s.l} onChange={(v2) => set("l", v2)} min={0} />
            {shape !== "round" && <Field id="w" label="Width (widest)" suffix={U} value={s.w} onChange={(v2) => set("w", v2)} min={0} />}
            <Field id="d" label="Maximum depth" suffix={U} value={s.d} onChange={(v2) => set("d", v2)} min={0} />
            <Field id="avg" label="Average depth (optional)" suffix={U} value={s.avg} onChange={(v2) => set("avg", v2)} min={0} hint="For shelves/slopes; defaults to max" />
            <Field id="ov" label="Liner edge overlap" suffix={U} value={s.ov} onChange={(v2) => set("ov", v2)} min={0} hint="Each side, to anchor the edge" />
            <Field id="turn" label="Pump turnover" suffix="hours" value={s.turn} onChange={(v2) => set("turn", v2)} min={0} hint="Time to circulate all the water once" />
            <Field id="price" label={`Liner price per sq ${U} (optional)`} prefix="$" value={s.price} onChange={(v2) => set("price", v2)} min={0} />
          </div>
        </form>
        <ResultCard error={err} label="Pond volume" value={err ? "–" : <span data-testid="vol">{m ? `${r(v.liters)} L` : `${r(v.gal)} gal`}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{m ? `${r(v.gal)} US gallons` : `${r(v.liters)} liters`} · {r(v.ft3 / (k * k * k), 1)} cubic {m ? "meters" : "feet"}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Liner size" v={<span data-testid="liner">{disp(ln.L)} × {disp(ln.W)} {U}</span>} />
              <Stat k="Liner area" v={`${areaU(ln.area)} sq ${U}`} />
              <Stat k="Surface area" v={`${areaU(shape === "rect" ? l * w : (Math.PI / 4) * l * w)} sq ${U}`} />
              {turn > 0 && <Stat k="Pump flow needed" v={<span data-testid="pump">{r(pumpGph(v.gal, turn))} gal/h ({r(pumpGph(v.liters, turn))} L/h)</span>} />}
              {price > 0 && <Stat k="Liner cost" v={<span data-testid="cost">${r((ln.area / (k * k)) * price, 2)}</span>} />}
              <Stat k="Water weight" v={`${r(v.gal * 8.34)} lb (${r(v.liters)} kg)`} />
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Volume = {shape === "rect" ? "L × W × average depth" : shape === "round" ? "π/4 × D² × average depth" : "π/4 × L × W × average depth"} = {r(v.ft3, 1)} ft³ × 7.48 = {r(v.gal)} gal</li>
                <li>Liner length = L + 2 × max depth + 2 × overlap = {disp(l)} + {disp(2 * d)} + {disp(2 * ov)} = {disp(ln.L)} {U}</li>
                <li>Liner width = W + 2 × max depth + 2 × overlap = {disp(w)} + {disp(2 * d)} + {disp(2 * ov)} = {disp(ln.W)} {U}</li>
                {turn > 0 && <li>Pump = volume ÷ turnover = {r(v.gal)} ÷ {turn} h = {r(pumpGph(v.gal, turn))} gal/h</li>}
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">Round the liner up to the next size sold. For irregular ponds, measure the longest length and widest width (the &quot;box&quot; method). Pump flow is at the height you&apos;ll lift water; check the pump&apos;s flow chart.</p>
          </>}
        </ResultCard>
      </div>
    </div>
  );
}
