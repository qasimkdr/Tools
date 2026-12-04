"use client";
import { Field, ResultCard, Segmented, Stat, downloadCsv } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { RATE_PERIODS, periodForDate, rateFor, totalMiles, type Purpose } from "@/lib/mileage";

const usd = (x: number) => (Number.isFinite(x) ? `$${x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "–");
const mi = (x: number) => `${Math.round(x * 10) / 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const PURPOSES: { id: Purpose | "custom"; label: string }[] = [{ id: "business", label: "Business" }, { id: "medical", label: "Medical" }, { id: "charity", label: "Charity" }, { id: "moving", label: "Military move" }, { id: "custom", label: "Custom rate" }];

export default function MileageCalculator() {
  const [s, set] = useUrlState({ m: "simple", per: "2026b", pur: "business", cr: "", dm: "miles", d: "25", o1: "", o2: "", rt: "1", n: "10", toll: "", mpg: "", gas: "", log: "2026-06-15~40~business~1|2026-07-20~40~business~1|2026-08-03~12~medical~0" });
  const mode = s.m === "log" ? "log" : "simple";
  const custom = s.pur === "custom";
  const period = RATE_PERIODS.find((p) => p.id === s.per) ?? RATE_PERIODS[0];
  const cents = custom ? Number(s.cr) : rateFor(period, s.pur as Purpose);
  const oneWay = s.dm === "odo" ? Number(s.o2) - Number(s.o1) : Number(s.d);
  const trips = Number(s.n) || 1, rt = s.rt === "1";
  const miles = totalMiles(oneWay, rt, trips);
  const toll = Number(s.toll) || 0, mpg = Number(s.mpg), gas = Number(s.gas);
  const amount = (miles * cents) / 100;
  const fuel = mpg > 0 && gas > 0 ? (miles / mpg) * gas : NaN;

  const rows = s.log.split("|").filter(Boolean).map((r) => { const [date = "", m = "", pur = "business", rtr = "0"] = r.split("~"); return { date, m: Number(m), pur: pur as Purpose, rt: rtr === "1" }; });
  const logged = rows.map((r) => {
    const p = periodForDate(r.date);
    const c = custom ? Number(s.cr) : p ? rateFor(p, r.pur) : NaN;
    const miles = (r.m || 0) * (r.rt ? 2 : 1);
    return { ...r, period: p, cents: c, miles, amount: (miles * c) / 100 };
  });
  const logTotal = logged.reduce((a, r) => a + (Number.isFinite(r.amount) ? r.amount : 0), 0);
  const logMiles = logged.reduce((a, r) => a + r.miles, 0);
  const setRow = (i: number, k: number, v: string) => { const a = rows.map((r) => [r.date, String(r.m || ""), r.pur, r.rt ? "1" : "0"]); a[i][k] = v.replace(/[~|]/g, ""); set("log", a.map((x) => x.join("~")).join("|")); };

  const err = custom && !(cents > 0 && cents < 500) ? "Enter your employer's rate in cents per mile (e.g. 65)." :
    mode === "simple" ? (s.dm === "odo" && !(Number(s.o2) > Number(s.o1)) ? "Enter the odometer reading at the start and a higher reading at the end." : !(oneWay > 0) ? "Enter the miles driven." : null)
      : (!rows.length ? "Add at least one trip." : logged.some((r) => !(r.m > 0)) ? "Enter the miles for every trip." : logged.some((r) => !Number.isFinite(r.cents)) ? "One of the dates is outside the IRS rate table (2019–2026). Pick a custom rate or another date." : null);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Mileage calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "simple", label: "Mileage amount" }, { id: "log", label: "Trip log (rate by date)" }]} />
          <div>
            <label htmlFor="pur" className="label">Purpose</label>
            <select id="pur" className="field" value={s.pur} onChange={(e) => set("pur", e.target.value)}>{PURPOSES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</select>
          </div>
          {custom && <Field id="cr" label="Your rate" suffix="¢/mile" value={s.cr} onChange={(v) => set("cr", v)} min={0} hint="Employer or state rate" />}
          {mode === "simple" ? <>
            {!custom && <div><label htmlFor="per" className="label">IRS rate period</label><select id="per" className="field" value={period.id} onChange={(e) => set("per", e.target.value)}>{RATE_PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}: {rateFor(p, s.pur as Purpose)}¢</option>)}</select></div>}
            <Segmented label="Distance" value={s.dm === "odo" ? "odo" : "miles"} onChange={(v) => set("dm", v)} options={[{ id: "miles", label: "Miles" }, { id: "odo", label: "Odometer start / end" }]} />
            {s.dm === "odo" ? <div className="grid grid-cols-2 gap-3">
              <Field id="o1" label="Odometer start" value={s.o1} onChange={(v) => set("o1", v)} min={0} />
              <Field id="o2" label="Odometer end" value={s.o2} onChange={(v) => set("o2", v)} min={0} />
            </div> : <Field id="d" label="Miles per trip (one way)" suffix="mi" value={s.d} onChange={(v) => set("d", v)} min={0} />}
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={rt} onChange={(e) => set("rt", e.target.checked ? "1" : "0")} /> Round trip (double the distance)</label>
            <div className="grid grid-cols-2 gap-3">
              <Field id="n" label="Number of trips" value={s.n} onChange={(v) => set("n", v)} min={1} inputMode="numeric" />
              <Field id="toll" label="Tolls and parking" prefix="$" value={s.toll} onChange={(v) => set("toll", v)} min={0} hint="Business: claimed on top" />
              <Field id="mpg" label="Fuel economy (optional)" suffix="mpg" value={s.mpg} onChange={(v) => set("mpg", v)} min={0} />
              <Field id="gas" label="Gas price (optional)" prefix="$" value={s.gas} onChange={(v) => set("gas", v)} min={0} hint="Per gallon" />
            </div>
          </> : <div>
            <span className="label">Trips (the date picks the IRS rate)</span>
            <div className="space-y-2" data-testid="log">
              {rows.map((r, i) => <div key={i} className="grid grid-cols-2 gap-2 border-b border-[var(--border)] pb-2 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)_minmax(0,1fr)_auto] sm:items-center sm:border-0 sm:pb-0">
                <input aria-label={`Trip ${i + 1} date`} type="date" className="field col-span-2 !py-1.5 sm:col-span-1" value={r.date} onChange={(e) => setRow(i, 0, e.target.value)} />
                <input aria-label={`Trip ${i + 1} miles`} placeholder="Miles" type="number" min={0} step="any" className="field w-full min-w-0 !py-1.5" value={r.m || ""} onChange={(e) => setRow(i, 1, e.target.value)} />
                <select aria-label={`Trip ${i + 1} purpose`} className="field w-full min-w-0 !py-1.5 text-sm" value={r.pur} onChange={(e) => setRow(i, 2, e.target.value)}>{PURPOSES.filter((p) => p.id !== "custom").map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</select>
                <label className="col-span-2 flex items-center gap-1.5 whitespace-nowrap text-xs sm:col-span-1"><input type="checkbox" checked={r.rt} onChange={(e) => setRow(i, 3, e.target.checked ? "1" : "0")} /> Round trip</label>
              </div>)}
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <button type="button" className="whitespace-nowrap rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("log", `${s.log}|${rows[rows.length - 1]?.date ?? "2026-07-01"}~~business~0`)} disabled={rows.length >= 40}>+ Add trip</button>
              {rows.length > 1 && <button type="button" className="whitespace-nowrap rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("log", s.log.split("|").slice(0, -1).join("|"))}>Remove last</button>}
            </div>
          </div>}
        </form>
        {mode === "simple" ? (
          <ResultCard error={err} label={custom ? "Mileage reimbursement" : `Mileage ${s.pur === "business" ? "deduction / reimbursement" : "deduction"}`} value={err ? "–" : <span data-testid="amount">{usd(amount + (s.pur === "business" ? toll : 0))}</span>}>
            {!err && <>
              <p className="mt-1 text-sm muted">{mi(miles)} miles × {cents}¢{custom ? "" : ` (${period.label} ${s.pur} rate)`}{s.pur === "business" && toll > 0 ? ` + ${usd(toll)} tolls and parking` : ""}.</p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="Total miles" v={<span data-testid="miles">{mi(miles)}</span>} />
                <Stat k="Rate" v={`${cents}¢ per mile`} />
                <Stat k="Mileage amount" v={usd(amount)} />
                <Stat k="Per trip" v={usd(amount / trips)} />
                {Number.isFinite(fuel) && <Stat k="Fuel cost (estimate)" v={<span data-testid="fuel">{usd(fuel)}</span>} />}
                {Number.isFinite(fuel) && <Stat k="Mileage minus fuel" v={usd(amount - fuel)} />}
              </dl>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  {s.dm === "odo" && <li>Distance = {s.o2} − {s.o1} = {mi(oneWay)} miles</li>}
                  <li>Miles = {mi(oneWay)}{rt ? " × 2 (round trip)" : ""} × {trips} trip{trips === 1 ? "" : "s"} = {mi(miles)}</li>
                  <li>Amount = {mi(miles)} × ${(cents / 100).toFixed(3).replace(/0$/, "")} = {usd(amount)}</li>
                  {s.pur === "business" && toll > 0 && <li>Plus tolls and parking: {usd(amount)} + {usd(toll)} = {usd(amount + toll)}</li>}
                  {Number.isFinite(fuel) && <li>Fuel = {mi(miles)} ÷ {mpg} mpg × {usd(gas)} = {usd(fuel)}</li>}
                </ol>
              </details>
              <p className="mt-3 text-xs subtle">The standard rate covers gas, wear, insurance and depreciation, so the fuel estimate is only part of the cost. Commuting between home and your regular workplace isn&apos;t deductible. Keep a log of dates, miles and purpose.</p>
            </>}
          </ResultCard>
        ) : (
          <ResultCard error={err} label="Trip log total" value={err ? "–" : <span data-testid="logtotal">{usd(logTotal)}</span>}>
            {!err && <>
              <p className="mt-1 text-sm muted">{mi(logMiles)} miles over {rows.length} trip{rows.length === 1 ? "" : "s"}, each at the rate in force on its date.</p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
                <table className="w-full whitespace-nowrap text-sm" data-testid="logtable">
                  <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Date</th><th className="px-3">Miles</th><th className="px-3">Rate</th><th className="px-3">Amount</th></tr></thead>
                  <tbody>{logged.map((r, i) => <tr key={i} className="border-t border-[var(--border)]"><td className="px-3 py-1">{r.date}</td><td className="px-3">{mi(r.miles)}</td><td className="px-3">{r.cents}¢</td><td className="px-3">{usd(r.amount)}</td></tr>)}</tbody>
                </table>
              </div>
              <button type="button" className="mt-3 rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-semibold" onClick={() => downloadCsv("mileage-log.csv", ["Date", "Purpose", "Round trip", "Miles", "Rate (cents)", "Amount"], logged.map((r) => [r.date, r.pur, r.rt ? "yes" : "no", r.miles, r.cents, r.amount.toFixed(2)]))}>Download CSV</button>
              <p className="mt-3 text-xs subtle">2026 has two business and medical rates: trips before July 1 use 72.5¢ and 20.5¢, trips from July 1 use 76¢ and 23.5¢.</p>
            </>}
          </ResultCard>
        )}
      </div>
      <div>
        <h2 className="text-base font-semibold">IRS standard mileage rates (cents per mile)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full whitespace-nowrap text-sm" data-testid="rates">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-2 py-1.5 sm:px-3">Period</th><th className="px-2 sm:px-3">Business</th><th className="px-2 sm:px-3">Medical*</th><th className="px-2 sm:px-3">Charity</th></tr></thead>
            <tbody>{RATE_PERIODS.map((p) => <tr key={p.id} className={`border-t border-[var(--border)] ${p.id === period.id && mode === "simple" ? "font-semibold" : ""}`}><td className="px-2 py-1 sm:px-3">{p.label.replace(/ \((\w+) 1 – (\w+) \d+\)/, " $1–$2")}</td><td className="px-2 sm:px-3">{p.business}</td><td className="px-2 sm:px-3">{p.medical}</td><td className="px-2 sm:px-3">{p.charity}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">*Medical and military moving share a rate; moving applies only to active-duty military moves since 2018. Source: IRS, Standard mileage rates.</p>
      </div>
    </div>
  );
}
