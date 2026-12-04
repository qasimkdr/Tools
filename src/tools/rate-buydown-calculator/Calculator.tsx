"use client";
import { Field, ResultCard, Segmented, Stat, downloadCsv } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { TEMP_TYPES, permanent, pmt, temporarySchedule } from "@/lib/buydown";

const usd = (x: number, d = 2) => (Number.isFinite(x) ? `$${x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })}` : "–");
const pct = (x: number) => `${Math.round(x * 1000) / 1000}%`;
type Mode = "temp" | "perm";

export default function RateBuydownCalculator() {
  const [s, set] = useUrlState({ m: "temp", price: "", loan: "400000", rate: "7", term: "30", type: "21", custom: "", nr: "6.5", pts: "2", keep: "7" });
  const mode = (s.m === "perm" ? "perm" : "temp") as Mode;
  const loan = Number(s.loan), rate = Number(s.rate), months = Math.round(Number(s.term) * 12), price = Number(s.price);
  const customCuts = s.custom.split(/[,\s/-]+/).map(Number).filter((x) => x > 0);
  const cuts = s.type === "custom" ? customCuts : (TEMP_TYPES[s.type] ?? TEMP_TYPES["21"]).cuts;
  const nr = Number(s.nr), pts = Number(s.pts), keep = Number(s.keep);
  const err = !(loan > 0) ? "Enter the loan amount." : !(rate > 0 && rate < 30) ? "Enter the note rate (the loan's full interest rate)." : !(months >= 12 && months <= 480) ? "Enter a loan term in years (e.g. 30)." :
    mode === "temp" && !cuts.length ? "Enter the rate cuts for each year, e.g. 3, 2, 1." : mode === "temp" && cuts.length > 5 ? "Use up to 5 buydown years." :
    mode === "perm" && !(nr > 0 && nr < rate) ? "Enter the lower rate the points buy (below the note rate)." : mode === "perm" && !(pts >= 0 && pts <= 10) ? "Enter the number of discount points (1 point = 1% of the loan)." : null;
  const t = !err && mode === "temp" ? temporarySchedule(loan, rate, months, cuts) : null;
  const p = !err && mode === "perm" ? permanent(loan, rate, nr, months, pts, keep > 0 ? keep : 7) : null;
  const note = pmt(loan, rate, months);
  const creditAsPrincipal = t ? note - pmt(loan - t.cost, rate, months) : NaN; // same money used to lower the loan
  const label = s.type === "custom" ? `${cuts.join("-")} custom` : TEMP_TYPES[s.type]?.label ?? "2-1";

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Rate buydown calculator">
          <Segmented label="Buydown type" value={mode} onChange={(v) => set("m", v)} options={[{ id: "temp", label: "Temporary (2-1, 3-2-1)" }, { id: "perm", label: "Permanent (points)" }]} />
          <div className="grid grid-cols-2 gap-3">
            <Field id="loan" label="Loan amount" prefix="$" value={s.loan} onChange={(v) => set("loan", v)} min={0} />
            <Field id="price" label="Home price (optional)" prefix="$" value={s.price} onChange={(v) => set("price", v)} min={0} hint="Shows cost as % of price" />
            <Field id="rate" label="Note rate" suffix="%" value={s.rate} onChange={(v) => set("rate", v)} min={0} hint="The loan's full rate" />
            <Field id="term" label="Loan term" suffix="years" value={s.term} onChange={(v) => set("term", v)} min={1} />
          </div>
          {mode === "temp" ? <>
            <div>
              <Segmented label="Buydown structure" value={s.type in TEMP_TYPES || s.type === "custom" ? s.type : "21"} onChange={(v) => set("type", v)} options={[...Object.entries(TEMP_TYPES).map(([id, x]) => ({ id, label: x.label })), { id: "custom", label: "Custom" }]} />
              <p className="mt-1 text-xs subtle">2-1 = 2 points off in year 1, 1 point off in year 2, then the note rate.</p>
            </div>
            {s.type === "custom" && <div><label htmlFor="custom" className="label">Rate cut each year (points)</label><input id="custom" className="field" placeholder="e.g. 1.5, 0.75" value={s.custom} onChange={(e) => set("custom", e.target.value)} />
              {(cuts.some((c) => c > 3) || cuts.some((c, k) => c - (cuts[k + 1] ?? 0) > 1)) && <p className="mt-1 text-xs text-amber-700" data-testid="fannie">Fannie Mae caps conventional buydowns at 3 points below the note rate, rising no more than 1 point a year.</p>}</div>}
          </> : <div className="grid grid-cols-2 gap-3">
            <Field id="pts" label="Discount points" value={s.pts} onChange={(v) => set("pts", v)} min={0} hint="1 point = 1% of the loan" />
            <Field id="nr" label="Rate after points" suffix="%" value={s.nr} onChange={(v) => set("nr", v)} min={0} hint="From your lender's quote" />
            <Field id="keep" label="Years you'll keep the loan" value={s.keep} onChange={(v) => set("keep", v)} min={0} hint="Before selling or refinancing" />
          </div>}
        </form>
        {mode === "temp" ? (
          <ResultCard error={err} label={`${label} buydown cost`} value={err ? "–" : <span data-testid="cost">{usd(t!.cost)}</span>}>
            {t && <>
              <p className="mt-1 text-sm muted">The amount a seller, builder or lender deposits to cover the lower payments; {(t.cost / loan * 100).toFixed(2)}% of the loan{price > 0 ? ` and ${(t.cost / price * 100).toFixed(2)}% of the price` : ""}.</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k={`Year 1 payment (${pct(t.years[0].rate)})`} v={<span data-testid="y1">{usd(t.years[0].payment)}</span>} />
                <Stat k={`Full payment (${pct(rate)})`} v={<span data-testid="full">{usd(t.notePayment)}</span>} />
                <Stat k="Year 1 saving per month" v={usd(t.years[0].savingMonthly)} />
                <Stat k="Months at a reduced rate" v={`${cuts.length * 12}`} />
                <Stat k={`Same money as a price cut (all ${Math.round(months / 12)} years)`} v={<span data-testid="pricecut">{usd(creditAsPrincipal)} a month</span>} />
              </dl>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  <li>Full payment at {pct(rate)}: {usd(loan, 0)} over {months} months = {usd(t.notePayment)}</li>
                  {t.years.slice(0, -1).map((y) => <li key={y.year}>Year {y.year} at {pct(y.rate)}: {usd(y.payment)}; saving {usd(y.savingMonthly)} × 12 = {usd(y.savingYear)}</li>)}
                  <li>Buydown cost = {t.years.slice(0, -1).map((y) => usd(y.savingYear)).join(" + ")} = <strong>{usd(t.cost)}</strong></li>
                </ol>
              </details>
              <p className="mt-3 text-xs subtle">Lenders usually qualify you at the full note rate, and the payment rises to {usd(t.notePayment)} in year {cuts.length + 1}. Seller-paid buydowns count toward your loan program&apos;s seller-concession limit; your loan documents set the exact amounts.</p>
            </>}
          </ResultCard>
        ) : (
          <ResultCard error={err} label="Break-even point" value={err ? "–" : <span data-testid="breakeven">{Number.isFinite(p!.breakEven) ? `${Math.ceil(p!.breakEven)} months` : "never"}</span>}>
            {p && <>
              <p className="mt-1 text-sm muted">{pts} point{pts === 1 ? "" : "s"} cost {usd(p.cost, 0)} and save {usd(p.saving)} a month ({(p.breakEven / 12).toFixed(1)} years to earn the cost back).</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="Cost of points" v={<span data-testid="ptcost">{usd(p.cost, 0)}</span>} />
                <Stat k="Monthly saving" v={<span data-testid="saving">{usd(p.saving)}</span>} />
                <Stat k={`Payment at ${pct(rate)}`} v={usd(p.before)} />
                <Stat k={`Payment at ${pct(nr)}`} v={usd(p.after)} />
                <Stat k={`Net after ${keep > 0 ? keep : 7} years`} v={<span data-testid="net">{usd(p.net, 0)}</span>} />
                <Stat k={`Interest saved in ${keep > 0 ? keep : 7} years`} v={usd(p.interestSaved, 0)} />
                <Stat k="Rate cut per point" v={pts > 0 ? `${((rate - nr) / pts).toFixed(3)} points` : "–"} />
              </dl>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  <li>Cost = {pts}% × {usd(loan, 0)} = {usd(p.cost, 0)}</li>
                  <li>Saving = {usd(p.before)} − {usd(p.after)} = {usd(p.saving)} a month</li>
                  <li>Break-even = {usd(p.cost, 0)} ÷ {usd(p.saving)} = {p.breakEven.toFixed(1)} months</li>
                  <li>Net after {keep > 0 ? keep : 7} years = {usd(p.saving)} × {Math.round((keep > 0 ? keep : 7) * 12)} − {usd(p.cost, 0)} = {usd(p.net, 0)}</li>
                </ol>
              </details>
              <p className="mt-3 text-xs subtle">{p.net >= 0 ? "Points pay off if you keep the loan past the break-even point." : "You'd sell or refinance before the points pay for themselves."} Points paid on a home purchase may be deductible; see IRS Topic 504.</p>
            </>}
          </ResultCard>
        )}
      </div>
      {t && <div>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold">Payment schedule</h2>
          <button type="button" className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-semibold" onClick={() => downloadCsv("buydown-schedule.csv", ["Year", "Rate %", "Monthly payment", "Monthly saving", "Yearly saving"], t.years.map((y) => [y.year, y.rate, y.payment.toFixed(2), y.savingMonthly.toFixed(2), y.savingYear.toFixed(2)]))}>Download CSV</button>
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full whitespace-nowrap text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Year</th><th className="px-3">Rate</th><th className="px-3">Payment</th><th className="px-3">Saving / year</th></tr></thead>
            <tbody>{t.years.map((y) => <tr key={y.year} className="border-t border-[var(--border)]"><td className="px-3 py-1">{y.year === t.years.length ? `${y.year}+` : y.year}</td><td className="px-3">{pct(y.rate)}</td><td className="px-3">{usd(y.payment)}</td><td className="px-3">{y.savingYear ? usd(y.savingYear) : "–"}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 className="mt-6 text-base font-semibold">Compare structures for this loan</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full whitespace-nowrap text-sm" data-testid="compare">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Type</th><th className="px-3">Year 1</th><th className="px-3">Cost</th><th className="px-3">% loan</th></tr></thead>
            <tbody>{Object.entries(TEMP_TYPES).map(([id, x]) => { const c = temporarySchedule(loan, rate, months, x.cuts); return <tr key={id} className={`border-t border-[var(--border)] ${id === s.type ? "font-semibold" : ""}`}><td className="px-3 py-1">{x.label}</td><td className="px-3">{usd(c.years[0].payment)}</td><td className="px-3">{usd(c.cost, 0)}</td><td className="px-3">{(c.cost / loan * 100).toFixed(2)}%</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
      {p && <div>
        <h2 className="text-base font-semibold">Net saving by years kept</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full whitespace-nowrap text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Years kept</th><th className="px-3">Payment savings</th><th className="px-3">Net of points</th></tr></thead>
            <tbody>{[2, 3, 5, 7, 10, 15, 30].filter((y) => y * 12 <= months).map((y) => { const q = permanent(loan, rate, nr, months, pts, y); return <tr key={y} className="border-t border-[var(--border)]"><td className="px-3 py-1">{y}</td><td className="px-3">{usd(q.paymentSavings, 0)}</td><td className={`px-3 ${q.net < 0 ? "text-red-700" : ""}`}>{usd(q.net, 0)}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
