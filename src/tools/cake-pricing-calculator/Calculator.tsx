"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { cakeCost, lineCost, marginOf, markupOf, parseLines, priceFromMargin, priceFromMarkup, serializeLines, servings, tierServings, type Line, type Shape } from "@/lib/cake";

const SAMPLE = "Flour~4.50~80~16|Sugar~3.20~64~14|Butter~5.00~16~8|Eggs~4.80~12~4|Frosting ingredients~6.00~1~1";

const usd = (x: number, d = 2) => (Number.isFinite(x) ? x.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: d, maximumFractionDigits: d }) : "–");
const num = (v: string) => (v === "" ? 0 : Number(v));
const r1 = (x: number) => Math.round(x * 10) / 10;

export default function CakePricingCalculator() {
  const [s, set] = useUrlState({ ing: "18", im: "total", lines: SAMPLE, dec: "7", box: "5", hrs: "4", rate: "20", oh: "10", del: "0", mi: "", mr: "", setup: "", tiers: "", mode: "markup", pct: "30", sv: "", shape: "round", a: "8", b: "12", h: "4", kind: "party" });
  const itemize = s.im === "items";
  const lines = parseLines(s.lines);
  const itemTotal = lines.reduce((a, l) => a + lineCost(l.price, l.size, l.used), 0);
  const setLine = (i: number, k: keyof Line, v: string) => { const l = lines.map((x) => ({ ...x })); (l[i] as Record<string, string | number>)[k] = k === "name" ? v : Number(v) || 0; set("lines", serializeLines(l)); };
  const deliveryTotal = num(s.del) + num(s.mi) * num(s.mr) + num(s.setup);
  const c = { ingredients: itemize ? itemTotal : num(s.ing), decorations: num(s.dec), packaging: num(s.box), hours: num(s.hrs), rate: num(s.rate), overheadPct: num(s.oh), delivery: deliveryTotal };
  const p = num(s.pct);
  const shape = (["round", "square", "sheet"].includes(s.shape) ? s.shape : "round") as Shape;
  const a = Number(s.a), b = Number(s.b), h = Number(s.h);
  const sizeOk = a > 0 && a <= 36 && (shape !== "sheet" || (b > 0 && b <= 36)) && h > 0 && h <= 12;
  const tierSizes = s.tiers.split(/[,\s]+/).map(Number).filter((x) => x > 0 && x <= 36).slice(0, 8);
  const tiered = shape !== "sheet" && tierSizes.length > 1;
  const est = tiered && h > 0 && h <= 12 ? { area: tierSizes.reduce((acc, d) => acc + servings(shape, d, d).area, 0), ...tierServings(shape, tierSizes, h) } : sizeOk ? servings(shape, a, shape === "sheet" ? b : a, h) : null;
  const wedding = s.kind === "wedding";
  const sv = s.sv !== "" ? Number(s.sv) : est ? (wedding ? est.wedding : est.party) : 0;
  const bad = Object.values(c).some((x) => !(x >= 0)) ? "Costs, hours and rates can't be negative."
    : !(p >= 0) || (s.mode === "margin" && p >= 100) ? (s.mode === "margin" ? "Enter a profit margin from 0% up to (not including) 100%." : "Enter a markup of 0% or more.")
    : c.ingredients + c.decorations + c.packaging + c.hours * c.rate + c.delivery <= 0 ? "Enter at least your ingredient cost." : null;
  const k = cakeCost(c);
  const price = s.mode === "margin" ? priceFromMargin(k.total, p) : priceFromMarkup(k.total, p);
  const profit = price - k.total;
  const perServing = sv > 0 ? price / sv : NaN;
  const markups = [0, 20, 30, 50, 75, 100];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Cake pricing calculator">
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Materials (this cake)</legend>
            <div className="col-span-2"><Segmented label="Ingredients" value={itemize ? "items" : "total"} onChange={(v) => set("im", v)} options={[{ id: "total", label: "Enter a total" }, { id: "items", label: "Itemize from package prices" }]} /></div>
            {itemize ? <div className="col-span-2 overflow-x-auto">
              <table className="w-full text-sm" data-testid="lines">
                <thead><tr className="text-left text-xs subtle"><th className="pb-1 pr-2 font-medium">Ingredient</th><th className="pr-2 font-medium">Package $</th><th className="pr-2 font-medium">Package size</th><th className="pr-2 font-medium">Used</th><th className="font-medium">Cost</th></tr></thead>
                <tbody>{lines.map((l, i) => (
                  <tr key={i}>
                    <td className="pr-2 py-0.5"><input aria-label={`Ingredient ${i + 1} name`} className="field !py-1.5 min-w-[7rem]" value={l.name} onChange={(e) => setLine(i, "name", e.target.value)} /></td>
                    <td className="pr-2"><input aria-label={`Ingredient ${i + 1} package price`} type="number" min={0} step="any" className="field !py-1.5 w-20" value={l.price || ""} onChange={(e) => setLine(i, "price", e.target.value)} /></td>
                    <td className="pr-2"><input aria-label={`Ingredient ${i + 1} package size`} type="number" min={0} step="any" className="field !py-1.5 w-20" value={l.size || ""} onChange={(e) => setLine(i, "size", e.target.value)} /></td>
                    <td className="pr-2"><input aria-label={`Ingredient ${i + 1} amount used`} type="number" min={0} step="any" className="field !py-1.5 w-20" value={l.used || ""} onChange={(e) => setLine(i, "used", e.target.value)} /></td>
                    <td className="tabular-nums">{usd(lineCost(l.price, l.size, l.used))}</td>
                  </tr>))}</tbody>
              </table>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("lines", s.lines + "|~~~")} disabled={lines.length >= 15}>+ Add ingredient</button>
                {lines.length > 1 && <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("lines", serializeLines(lines.slice(0, -1)))}>Remove last</button>}
                <span className="subtle">Use the same unit (oz, g, cups, each) for package size and amount used. Total <strong data-testid="itemtotal">{usd(itemTotal)}</strong></span>
              </div>
            </div>
              : <Field id="ing" label="Ingredients total" prefix="$" value={s.ing} onChange={(v) => set("ing", v)} min={0} hint="Flour, butter, eggs, filling, frosting" />}
            <Field id="dec" label="Decorations" prefix="$" value={s.dec} onChange={(v) => set("dec", v)} min={0} hint="Fondant, toppers, flowers" />
            <Field id="box" label="Box, board & packaging" prefix="$" value={s.box} onChange={(v) => set("box", v)} min={0} />
            <Field id="oh" label="Overhead" suffix="% of materials" value={s.oh} onChange={(v) => set("oh", v)} min={0} hint="Power, gas, wear on pans" />
          </fieldset>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Labor and delivery</legend>
            <Field id="hrs" label="Hours (bake, decorate, clean)" suffix="h" value={s.hrs} onChange={(v) => set("hrs", v)} min={0} />
            <Field id="rate" label="Hourly wage" prefix="$" value={s.rate} onChange={(v) => set("rate", v)} min={0} />
            <Field id="del" label="Delivery base fee" prefix="$" value={s.del} onChange={(v) => set("del", v)} min={0} hint="0 for pickup" />
            <Field id="mi" label="Delivery distance" suffix="mi" value={s.mi} onChange={(v) => set("mi", v)} min={0} hint="Round trip" />
            <Field id="mr" label="Your rate per mile" prefix="$" value={s.mr} onChange={(v) => set("mr", v)} min={0} hint="Fuel, wear, time" />
            <Field id="setup" label="Setup / assembly fee" prefix="$" value={s.setup} onChange={(v) => set("setup", v)} min={0} hint="Tiered cakes at the venue" />
          </fieldset>
          <Segmented label="Profit method" value={s.mode === "margin" ? "margin" : "markup"} onChange={(v) => set("mode", v)} options={[{ id: "markup", label: "Markup on cost" }, { id: "margin", label: "Profit margin on price" }]} />
          <Field id="pct" label={s.mode === "margin" ? "Profit margin" : "Markup"} suffix="%" value={s.pct} onChange={(v) => set("pct", v)} min={0} />
          <fieldset className="space-y-3">
            <legend className="label">Cake size (for servings)</legend>
            <Segmented label="Pan shape" value={shape} onChange={(v) => set("shape", v)} options={[{ id: "round", label: "Round" }, { id: "square", label: "Square" }, { id: "sheet", label: "Sheet / rectangle" }]} />
            <div className="grid grid-cols-3 gap-3">
              <Field id="a" label={shape === "round" ? "Diameter" : shape === "square" ? "Side" : "Width"} suffix="in" value={s.a} onChange={(v) => set("a", v)} min={0} />
              {shape === "sheet" && <Field id="b" label="Length" suffix="in" value={s.b} onChange={(v) => set("b", v)} min={0} />}
              <Field id="h" label="Height" suffix="in" value={s.h} onChange={(v) => set("h", v)} min={0} />
            </div>
            {shape !== "sheet" && <div>
              <label htmlFor="tiers" className="label">Tiered cake: tier sizes (optional)</label>
              <input id="tiers" className="field" inputMode="decimal" placeholder="e.g. 6, 8, 10" value={s.tiers} onChange={(e) => set("tiers", e.target.value)} />
              <p className="mt-1 text-xs subtle">{tiered ? `${tierSizes.length} tiers: ${tierSizes.join("″ + ")}″ ${shape}` : "Two or more sizes in inches; overrides the single size above"}</p>
            </div>}
            <Segmented label="Slice size" value={wedding ? "wedding" : "party"} onChange={(v) => set("kind", v)} options={[{ id: "party", label: "Party (1.5 × 2 in)" }, { id: "wedding", label: "Wedding (1 × 2 in)" }]} />
            <Field id="sv" label="Servings (optional override)" value={s.sv} onChange={(v) => set("sv", v)} min={0} inputMode="numeric" hint={est ? `Estimated: ${wedding ? est.wedding : est.party} ${wedding ? "wedding" : "party"} servings` : "Enter a size to estimate"} />
          </fieldset>
        </form>
        <ResultCard error={bad} label="Price to charge" value={bad ? "–" : <span data-testid="price">{usd(price)}</span>}>
          {!bad && <>
            <p className="mt-1 text-sm muted">{sv > 0 ? <>About <span data-testid="perserving">{usd(perServing)}</span> per serving for {sv} servings.</> : "Add a cake size or servings to see a per-slice price."}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Total cost" v={<span data-testid="cost">{usd(k.total)}</span>} />
              <Stat k="Profit" v={<span data-testid="profit">{usd(profit)}</span>} />
              <Stat k="Materials" v={usd(k.materials)} />
              <Stat k="Labor" v={usd(k.labor)} />
              <Stat k="Markup / margin" v={`${r1(markupOf(k.total, price))}% / ${r1(marginOf(k.total, price))}%`} />
              <Stat k="Cost per serving" v={sv > 0 ? usd(k.total / sv) : "–"} />
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Materials: {usd(c.ingredients)} + {usd(c.decorations)} + {usd(c.packaging)} = {usd(k.materials)}</li>
                <li>Overhead: {c.overheadPct}% × {usd(k.materials)} = {usd(k.overhead)}</li>
                <li>Labor: {c.hours} h × {usd(c.rate)} = {usd(k.labor)}</li>
                {itemize && <li>Ingredients: {lines.filter((l) => l.size > 0 && l.used > 0).map((l) => `${l.name || "item"} ${usd(l.price)} × ${l.used}/${l.size}`).join(" + ")} = {usd(itemTotal)}</li>}
                {c.delivery > 0 && <li>Delivery & setup: {usd(num(s.del))}{num(s.mi) ? ` + ${num(s.mi)} mi × ${usd(num(s.mr))}` : ""}{num(s.setup) ? ` + ${usd(num(s.setup))} setup` : ""} = {usd(c.delivery)}</li>}
                <li>Total cost: {usd(k.materials)} + {usd(k.overhead)} + {usd(k.labor)}{c.delivery ? ` + ${usd(c.delivery)} delivery` : ""} = {usd(k.total)}</li>
                <li>{s.mode === "margin" ? `Price = cost ÷ (1 − ${p}%) = ${usd(k.total)} ÷ ${r1(1 - p / 100)}` : `Price = cost × (1 + ${p}%) = ${usd(k.total)} × ${1 + p / 100}`} = <strong>{usd(price)}</strong></li>
                {est && tiered && <li>Servings: {tierSizes.map((d) => `${d}″`).join(" + ")} tiers = {r1(est.area)} sq in ÷ {wedding ? 2 : 3} ≈ {wedding ? est.wedding : est.party}</li>}
                {est && !tiered && <li>Servings: {shape === "round" ? `π × (${a} ÷ 2)²` : shape === "square" ? `${a} × ${a}` : `${a} × ${b}`} = {r1(est.area)} sq in ÷ {wedding ? 2 : 3} sq in per slice{h !== 4 ? ` × ${h}/4 for height` : ""} ≈ {wedding ? est.wedding : est.party}</li>}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {!bad && <div>
        <h2 className="text-base font-semibold">Price at different markups</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Markup</th><th className="px-3">Price</th><th className="px-3">Profit</th><th className="px-3">Per serving</th></tr></thead>
            <tbody>{markups.map((m) => { const pr = priceFromMarkup(k.total, m); return <tr key={m} className="border-t border-[var(--border)]"><td className="px-3 py-1">{m}% <span className="subtle">({r1(marginOf(k.total, pr))}% margin)</span></td><td className="px-3">{usd(pr)}</td><td className="px-3">{usd(pr - k.total)}</td><td className="px-3">{sv > 0 ? usd(pr / sv) : "–"}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
      <div>
        <h2 className="text-base font-semibold">Servings by cake size (4-inch-tall cake)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="servings">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Pan</th><th className="px-3">Party servings</th><th className="px-3">Wedding servings</th></tr></thead>
            <tbody>{([["round", 6], ["round", 8], ["round", 10], ["round", 12], ["square", 8], ["square", 10], ["sheet", 9, 13], ["sheet", 12, 18]] as [Shape, number, number?][]).map(([sh, x, y]) => { const e = servings(sh, x, y ?? x); return <tr key={`${sh}${x}${y ?? ""}`} className="border-t border-[var(--border)]"><td className="px-3 py-1">{y ? `${x} × ${y} in sheet` : `${x} in ${sh}`}</td><td className="px-3">{e.party}</td><td className="px-3">{e.wedding}</td></tr>; })}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Top area ÷ 3 sq in (party) or 2 sq in (wedding), rounded down. Published charts round a little differently, so treat these as close estimates.</p>
      </div>
    </div>
  );
}
