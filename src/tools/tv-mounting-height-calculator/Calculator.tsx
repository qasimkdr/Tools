"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { distanceFor, screenSize, verticalAngle, viewingAngle } from "@/lib/tvMount";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const ftin = (inches: number) => { if (!Number.isFinite(inches)) return "–"; const t = Math.round(inches); return `${Math.floor(t / 12)} ft ${t % 12} in`; };

export default function TvMountingHeightCalculator() {
  const [s, set] = useUrlState({ u: "in", size: "65", ar: "16:9", eye: "42", dist: "120", c: "", off: "", fp: "" });
  const metric = s.u === "cm";
  const k = metric ? 2.54 : 1; // display unit per inch
  const lu = metric ? "cm" : "in";
  const size = Number(s.size); // diagonal in inches always
  const [aw, ah] = s.ar === "21:9" ? [21, 9] : s.ar === "4:3" ? [4, 3] : [16, 9];
  const eye = Number(s.eye) / k, dist = Number(s.dist) / k, off = Number(s.off) / k, fp = Number(s.fp) / k;
  const custom = s.c !== "" ? Number(s.c) / k : NaN;
  const err = !(size >= 10 && size <= 150) ? "Enter the TV's screen size (diagonal, 10–150 inches)." : !(eye > 10 && eye < 80) ? `Enter your seated eye height (measure floor to eyes while sitting, in ${lu}).` : !(dist > 12) ? "Enter the viewing distance (eyes to screen)." : null;
  const sc = screenSize(size, aw, ah);
  const fpMin = fp > 0 ? fp + sc.h / 2 : NaN; // centre if the bottom edge must sit at a fireplace/furniture top (user adds any gap)
  const centre = Number.isFinite(custom) ? custom : Number.isFinite(fpMin) && fpMin > eye ? fpMin : eye;
  const bottom = centre - sc.h / 2, top = centre + sc.h / 2;
  const vAng = verticalAngle(centre, eye, dist);
  const hAng = viewingAngle(sc.w, dist);
  const d30 = distanceFor(sc.w, 30), d40 = distanceFor(sc.w, 40);
  const D = (x: number) => `${r(x * k, metric ? 0 : 1)} ${lu}`;
  const toggle = (u: string) => {
    if (u === s.u) return;
    const f = u === "cm" ? 2.54 : 1 / 2.54, c = (x: string) => (x === "" ? "" : String(Math.round(Number(x) * f * 10) / 10));
    set("u", u); set("eye", c(s.eye)); set("dist", c(s.dist)); set("c", c(s.c)); set("off", c(s.off)); set("fp", c(s.fp));
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="TV mounting height calculator">
          <Segmented label="Units" value={metric ? "cm" : "in"} onChange={toggle} options={[{ id: "in", label: "Imperial (in)" }, { id: "cm", label: "Metric (cm)" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="size" label="TV size (diagonal)" suffix="in" value={s.size} onChange={(v) => set("size", v)} min={0} hint="Screen size is always in inches" />
            <div className="col-span-2 sm:col-span-1"><label htmlFor="ar" className="label">Aspect ratio</label><select id="ar" className="field" value={s.ar} onChange={(e) => set("ar", e.target.value)}><option value="16:9">16:9 (standard TV)</option><option value="21:9">21:9 (ultrawide)</option><option value="4:3">4:3 (older TV)</option></select></div>
            <Field id="eye" label="Seated eye height" suffix={lu} value={s.eye} onChange={(v) => set("eye", v)} min={0} hint="Floor to eyes, sitting on your sofa" />
            <Field id="dist" label="Viewing distance" suffix={lu} value={s.dist} onChange={(v) => set("dist", v)} min={0} hint="Eyes to the screen" />
          </div>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Optional</legend>
            <Field id="fp" label="Fireplace / furniture top" suffix={lu} value={s.fp} onChange={(v) => set("fp", v)} min={0} hint="Add any gap you want above it" />
            <Field id="c" label="Your planned center height" suffix={lu} value={s.c} onChange={(v) => set("c", v)} min={0} hint="Check its viewing angle" />
            <Field id="off" label="Mount plate offset" suffix={lu} value={s.off} onChange={(v) => set("off", v)} min={0} hint="TV bottom edge to the wall plate's center" />
          </fieldset>
        </form>
        <ResultCard error={err} label="Height to the center of the screen" value={err ? "–" : <span data-testid="center">{D(centre)}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{!metric ? `${ftin(centre)} from the floor. ` : ""}{Number.isFinite(custom) ? "Your planned height." : Number.isFinite(fpMin) && fpMin > eye ? "Raised so the TV clears the fireplace or furniture." : "Center at seated eye level, the usual recommendation."}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Bottom edge of screen" v={<span data-testid="bottom">{D(bottom)}</span>} />
              <Stat k="Top edge of screen" v={D(top)} />
              <Stat k="Screen width × height" v={`${D(sc.w)} × ${D(sc.h)}`} />
              <Stat k="Look-up angle to center" v={<span data-testid="vangle">{r(vAng)}°</span>} />
              {Number.isFinite(off) && off > 0 && <Stat k="Wall plate center height" v={<span data-testid="plate">{D(bottom + off)}</span>} />}
              {vAng > 1 && <Stat k="Tilt to face your eyes" v={`about ${r(vAng, 0)}° down`} />}
              <Stat k="Your horizontal viewing angle" v={<span data-testid="hangle">{r(hAng)}°</span>} />
              <Stat k="Distance for 30° / 40°" v={`${D(d30)} / ${D(d40)}`} />
            </dl>
            <svg viewBox="0 0 300 150" className="mt-3 w-full max-w-sm" role="img" aria-label="Side view: wall-mounted TV, seated viewer and eye line" data-testid="diagram">
              {(() => { const H = Math.max(top, eye) * 1.15 + 6, y = (v: number) => 140 - (v / H) * 130, dx = Math.min(200, 60 + dist / 2);
                return <>
                  <line x1={20} y1={140} x2={290} y2={140} stroke="currentColor" />
                  <line x1={20} y1={10} x2={20} y2={140} stroke="currentColor" strokeWidth={2} />
                  <rect x={21} y={y(top)} width={6} height={y(bottom) - y(top)} fill="var(--color-brand-600)" />
                  <line x1={27} y1={y(centre)} x2={dx} y2={y(eye)} stroke="#d97706" strokeDasharray="4 3" />
                  <circle cx={dx} cy={y(eye)} r={5} fill="currentColor" />
                  <line x1={dx} y1={y(eye) + 5} x2={dx} y2={140} stroke="currentColor" strokeOpacity={0.4} />
                  <text x={32} y={y(top) + 8} fontSize={8} fill="currentColor">top {D(top)}</text>
                  <text x={32} y={y(bottom)} fontSize={8} fill="currentColor">bottom {D(bottom)}</text>
                  <text x={dx + 8} y={y(eye) + 3} fontSize={8} fill="currentColor">eyes {D(eye)}</text>
                  <text x={(27 + dx) / 2} y={Math.min(y(centre), y(eye)) - 4} fontSize={8} textAnchor="middle" fill="currentColor">{r(vAng)}°</text>
                </>; })()}
            </svg>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Screen height = diagonal × {ah} ÷ √({aw}² + {ah}²) = {size} × {ah} ÷ {r(Math.hypot(aw, ah), 2)} = {r(sc.h, 1)} in</li>
                <li>Center height = {Number.isFinite(custom) ? "your planned height" : Number.isFinite(fpMin) && fpMin > eye ? `fireplace/furniture top + half the screen = ${r(fp, 1)} + ${r(sc.h / 2, 1)}` : "seated eye height"} = {r(centre, 1)} in</li>
                <li>Bottom = center − half height = {r(centre, 1)} − {r(sc.h / 2, 1)} = {r(bottom, 1)} in</li>
                <li>Look-up angle = atan((center − eye) ÷ distance) = atan({r(centre - eye, 1)} ÷ {r(dist, 0)}) = {r(vAng)}°</li>
                <li>Viewing distance for a θ° field of view = width ÷ (2 × tan(θ/2)): 30° → {r(d30 / 12, 1)} ft, 40° → {r(d40 / 12, 1)} ft</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">Mounting height and distance by TV size (eye height {D(eye)})</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">TV</th><th className="px-3">Bottom edge</th><th className="px-3">Top edge</th><th className="hidden px-3 sm:table-cell">Distance 30°–40°</th></tr></thead>
            <tbody>{[43, 50, 55, 65, 75, 85, 98].map((d) => { const z = screenSize(d, aw, ah); return <tr key={d} className={`border-t border-[var(--border)] ${d === size ? "font-semibold" : ""}`}><td className="px-3 py-1">{d}″</td><td className="px-3">{Number.isFinite(eye) ? D(eye - z.h / 2) : "–"}</td><td className="px-3">{Number.isFinite(eye) ? D(eye + z.h / 2) : "–"}</td><td className="hidden px-3 sm:table-cell">{r(distanceFor(z.w, 40) / 12, 1)}–{r(distanceFor(z.w, 30) / 12, 1)} ft</td></tr>; })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
