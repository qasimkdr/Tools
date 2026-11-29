"use client";
import { Field, ResultCard, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { annualPension, impliedRate, payments, pv } from "@/lib/pension";

const usd = (x: number) => (Number.isFinite(x) ? `$${Math.round(x).toLocaleString("en-US")}` : "–");

export default function PensionCalculator() {
  const [s, set] = useUrlState({ fas: "75000", yrs: "30", mult: "2", red: "0", cola: "2", pay: "25", rate: "5", lump: "", start: "65" });
  const fas = Number(s.fas), yrs = Number(s.yrs), mult = Number(s.mult), red = Number(s.red) || 0, cola = Number(s.cola) || 0, pay = Number(s.pay), rate = Number(s.rate), lump = Number(s.lump), start = Number(s.start);
  const err = !(fas > 0) ? "Enter your final average salary (the salary your plan averages, often the last or highest 3–5 years)." : !(yrs > 0 && yrs <= 60) ? "Enter your years of service." : !(mult > 0 && mult <= 10) ? "Enter your plan's multiplier (benefit factor), e.g. 2 for 2% per year." : !(pay >= 1 && pay <= 60) ? "Enter how many years you expect to receive the pension." : null;
  const annual = annualPension(fas, yrs, mult, red);
  const stream = err ? [] : payments(annual, pay, cola);
  const total = stream.reduce((a, b) => a + b, 0);
  const value = pv(stream, rate);
  const irr = lump > 0 ? impliedRate(stream, lump) : NaN;
  const replacement = (annual / fas) * 100;
  const max = Math.max(1, ...stream);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Pension calculator">
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Your plan&apos;s formula</legend>
            <Field id="fas" label="Final average salary" prefix="$" value={s.fas} onChange={(v) => set("fas", v)} min={0} />
            <Field id="yrs" label="Years of service" value={s.yrs} onChange={(v) => set("yrs", v)} min={0} />
            <Field id="mult" label="Multiplier (per year)" suffix="%" value={s.mult} onChange={(v) => set("mult", v)} min={0} hint="Benefit factor, e.g. 1.5–2.5%" />
            <Field id="red" label="Early-retirement reduction" suffix="%" value={s.red} onChange={(v) => set("red", v)} min={0} hint="Total cut, from your plan" />
          </fieldset>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Payments and value</legend>
            <Field id="start" label="Age pension starts" value={s.start} onChange={(v) => set("start", v)} min={0} inputMode="numeric" />
            <Field id="pay" label="Years of payments" value={s.pay} onChange={(v) => set("pay", v)} min={1} inputMode="numeric" hint="Your planning horizon" />
            <Field id="cola" label="Cost-of-living increase" suffix="%/yr" value={s.cola} onChange={(v) => set("cola", v)} min={0} hint="0 if your plan has none" />
            <Field id="rate" label="Discount rate" suffix="%" value={s.rate} onChange={(v) => set("rate", v)} hint="For today's value" />
            <Field id="lump" label="Lump-sum offer (optional)" prefix="$" value={s.lump} onChange={(v) => set("lump", v)} min={0} />
          </fieldset>
        </form>
        <ResultCard error={err} label="Estimated annual pension" value={err ? "–" : <span data-testid="annual">{usd(annual)}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{usd(annual / 12)} a month, replacing {Math.round(replacement * 10) / 10}% of your final average salary.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Monthly pension" v={<span data-testid="monthly">{usd(annual / 12)}</span>} />
              <Stat k="Replacement rate" v={`${Math.round(replacement * 10) / 10}%`} />
              <Stat k={`Total paid over ${pay} years`} v={<span data-testid="total">{usd(total)}</span>} />
              <Stat k={`Pension in year ${pay} (with COLA)`} v={usd(stream[stream.length - 1])} />
              <Stat k={`Value today at ${s.rate}%`} v={<span data-testid="pv">{usd(value)}</span>} />
              {lump > 0 && <Stat k="Rate at which the lump sum equals the pension" v={<span data-testid="irr">{Number.isFinite(irr) ? `${Math.round(irr * 100) / 100}%` : "–"}</span>} />}
            </dl>
            {lump > 0 && Number.isFinite(irr) && <p className="mt-3 text-sm" data-testid="compare">Taking the {usd(lump)} lump sum, you&apos;d need to earn about {Math.round(irr * 100) / 100}% a year on it to pay yourself the same {pay}-year income. {value > lump ? `At ${s.rate}%, the pension is worth more (${usd(value)}).` : `At ${s.rate}%, the lump sum is worth more.`}</p>}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Annual pension = years × multiplier × final average salary = {yrs} × {mult}% × {usd(fas)} = {usd(yrs * (mult / 100) * fas)}</li>
                {red > 0 && <li>Early-retirement reduction {red}%: × {1 - red / 100} = {usd(annual)}</li>}
                <li>Payments grow {cola}% a year for {pay} years: total {usd(total)}</li>
                <li>Value today = Σ payment ÷ (1 + {s.rate}%)<sup>t</sup> (paid at the start of each year) = {usd(value)}</li>
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">An estimate from a typical defined-benefit formula. Your plan&apos;s documents decide the real benefit, including vesting, caps, survivor options and how final salary is averaged.</p>
          </>}
        </ResultCard>
      </div>
      {!err && <div>
        <h2 className="text-base font-semibold">Pension by year</h2>
        <svg viewBox="0 0 300 110" className="mt-3 w-full max-w-xl" role="img" aria-label="Bar chart of yearly pension payments" data-testid="chart">
          {stream.map((p, i) => { const w = 280 / stream.length, h = (p / max) * 85; return <rect key={i} x={10 + i * w} y={95 - h} width={Math.max(1, w - 1)} height={h} fill="var(--color-brand-500)" fillOpacity={0.6} />; })}
          <text x={10} y={107} fontSize={8} fill="currentColor">age {start}</text>
          <text x={290} y={107} fontSize={8} textAnchor="end" fill="currentColor">age {start + pay - 1}</text>
        </svg>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Years of service</th><th className="px-3">Annual pension</th><th className="px-3">Replacement</th></tr></thead>
            <tbody>{[10, 15, 20, 25, 30, 35, 40].map((y) => <tr key={y} className={`border-t border-[var(--border)] ${y === yrs ? "font-semibold" : ""}`}><td className="px-3 py-1">{y}</td><td className="px-3">{usd(annualPension(fas, y, mult, red))}</td><td className="px-3">{Math.round(y * mult * 10) / 10}%</td></tr>)}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
