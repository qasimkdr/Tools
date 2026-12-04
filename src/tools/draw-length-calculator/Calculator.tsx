"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { AMO_ADD, arrowLength, drawFromSpan, half } from "@/lib/drawLength";

const r1 = (x: number) => (Number.isFinite(x) ? `${Math.round(x * 10) / 10}` : "–");
const cm = (inch: number) => `${Math.round(inch * 2.54 * 10) / 10} cm`;
type Method = "span" | "height" | "measured";
type Bow = "compound" | "recurve" | "longbow";

export default function DrawLengthCalculator() {
  const [s, set] = useUrlState({ u: "in", me: "span", span: "70", h: "", ms: "", bow: "compound" });
  const metric = s.u === "cm";
  const me = (["span", "height", "measured"].includes(s.me) ? s.me : "span") as Method;
  const bow = (["compound", "recurve", "longbow"].includes(s.bow) ? s.bow : "compound") as Bow;
  const toIn = (v: string) => (metric ? Number(v) / 2.54 : Number(v));
  const span = toIn(s.span), h = toIn(s.h), ms = toIn(s.ms);
  const raw = me === "span" ? drawFromSpan(span) : me === "height" ? drawFromSpan(h) : ms + AMO_ADD;
  const err = me === "span" && !(span > 30 && span < 110) ? `Enter your wingspan (arm span) in ${metric ? "centimeters" : "inches"}, fingertip to fingertip.` :
    me === "height" && !(h > 30 && h < 110) ? `Enter your height in ${metric ? "centimeters" : "inches"}.` :
    me === "measured" && !(ms > 10 && ms < 40) ? `Enter the distance from the string (nocking point) to the bow's pivot point at full draw, in ${metric ? "centimeters" : "inches"}.` : null;
  const dl = half(raw);
  const arrow = arrowLength(dl, bow);
  const ape = Number.isFinite(span) && Number.isFinite(h) && h > 0 && span > 0 ? span - h : NaN;
  const toggle = (u: string) => {
    if (u === s.u) return;
    const f = u === "cm" ? 2.54 : 1 / 2.54;
    const c = (v: string) => (v && Number(v) > 0 ? String(Math.round(Number(v) * f * 10) / 10) : v);
    set("span", c(s.span)); set("h", c(s.h)); set("ms", c(s.ms)); set("u", u);
  };
  const unit = metric ? "cm" : "in";

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Draw length calculator">
          <Segmented label="Units" value={metric ? "cm" : "in"} onChange={toggle} options={[{ id: "in", label: "Imperial (inches)" }, { id: "cm", label: "Metric (cm)" }]} />
          <Segmented label="Method" value={me} onChange={(v) => set("me", v)} options={[{ id: "span", label: "Wingspan" }, { id: "height", label: "Height" }, { id: "measured", label: "Measured at full draw" }]} />
          {me === "span" && <Field id="span" label="Wingspan (arm span)" suffix={unit} value={s.span} onChange={(v) => set("span", v)} min={0} hint="Arms straight out at shoulder height, palms forward, fingertip to fingertip" />}
          {me === "height" && <Field id="h" label="Height" suffix={unit} value={s.h} onChange={(v) => set("h", v)} min={0} hint="Rougher: assumes your wingspan equals your height" />}
          {me === "measured" && <Field id="ms" label="String to pivot point at full draw" suffix={unit} value={s.ms} onChange={(v) => set("ms", v)} min={0} hint="Nocking point to the deepest part of the grip" />}
          {me === "span" && <Field id="h2" label="Height (optional)" suffix={unit} value={s.h} onChange={(v) => set("h", v)} min={0} hint="Compares the two methods" />}
          <div>
            <label htmlFor="bow" className="label">Bow type</label>
            <select id="bow" className="field" value={bow} onChange={(e) => set("bow", e.target.value)}><option value="compound">Compound</option><option value="recurve">Recurve</option><option value="longbow">Longbow</option></select>
          </div>
        </form>
        <ResultCard error={err} label="Estimated draw length" value={err ? "–" : <span data-testid="dl">{r1(dl)}&Prime;</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{cm(dl)}. {me === "measured" ? `${r1(ms)}″ + 1.75″ = ${r1(raw)}″ (AMO draw length)` : `${r1(me === "span" ? span : h)}″ ÷ 2.5 = ${r1(raw)}″`}, rounded to the nearest ½″.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Exact estimate" v={<span data-testid="raw">{(Math.round(raw * 100) / 100).toString()}″</span>} />
              <Stat k="Draw length (metric)" v={cm(dl)} />
              <Stat k={`Typical ${bow} arrow length`} v={<span data-testid="arrow">{r1(arrow)}″ ({cm(arrow)})</span>} />
              {me === "span" && <Stat k="(Wingspan − 15) ÷ 2 method" v={<span data-testid="alt">{r1((span - 15) / 2)}″</span>} />}
              {me === "span" && Number.isFinite(ape) && <Stat k="Height method gives" v={<span data-testid="hdl">{r1(half(drawFromSpan(h)))}″</span>} />}
              {me === "span" && Number.isFinite(ape) && <Stat k="Wingspan minus height" v={`${ape >= 0 ? "+" : ""}${r1(ape)}″`} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {metric && <li>Convert: {me === "span" ? s.span : me === "height" ? s.h : s.ms} cm ÷ 2.54 = {r1(me === "span" ? span : me === "height" ? h : ms)} in</li>}
                {me === "measured" ? <li>Draw length = {r1(ms)} + 1.75 = {r1(raw)} in</li> : <li>Draw length = {r1(me === "span" ? span : h)} ÷ 2.5 = {(Math.round(raw * 100) / 100).toString()} in</li>}
                <li>Round to the nearest ½ in: {r1(dl)} in</li>
                <li>Arrow ≈ draw length + {bow === "compound" ? 1 : 2} in = {r1(arrow)} in</li>
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">A starting point, not a fitting. At full draw your string should touch the corner of your mouth and tip of your nose with the bow arm slightly bent; have a pro shop confirm draw length and choose arrow spine.</p>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">Draw length by wingspan</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full whitespace-nowrap text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-2 py-1.5 sm:px-3">Wingspan</th><th className="px-2 sm:px-3">Draw</th><th className="px-2 sm:px-3">Arrow: compound</th><th className="px-2 sm:px-3">recurve</th></tr></thead>
            <tbody>{[55, 58, 60, 63, 65, 68, 70, 73, 75, 78, 80].map((w) => { const d = half(drawFromSpan(w)); const mine = me === "span" && Math.abs(span - w) < 1.25; return <tr key={w} className={`border-t border-[var(--border)] ${mine ? "font-semibold" : ""}`}><td className="px-2 py-1 sm:px-3">{w}″ <span className="subtle">({Math.round(w * 2.54)} cm)</span></td><td className="px-2 sm:px-3">{d}″</td><td className="px-2 sm:px-3">{d + 1}″</td><td className="px-2 sm:px-3">{d + 2}″</td></tr>; })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
