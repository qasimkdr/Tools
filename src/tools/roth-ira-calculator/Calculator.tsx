"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { CATCHUP_2026, LIMIT_2026, PHASE_2026, project, rothLimit, type RothStatus } from "@/lib/roth";

const usd = (x: number) => (Number.isFinite(x) ? `$${Math.round(x).toLocaleString("en-US")}` : "–");

export default function RothIraCalculator() {
  const [s, set] = useUrlState({ st: "single", magi: "90000", comp: "90000", age: "30", ret: "65", bal: "0", c: "", rate: "7", raise: "0", tax: "22", other: "" });
  const st = (["single", "mfj", "mfs"].includes(s.st) ? s.st : "single") as RothStatus;
  const age = Number(s.age), ret = Number(s.ret), magi = Number(s.magi), comp = Number(s.comp);
  const lim = rothLimit(st, magi, age >= 50, comp, Number(s.other) || 0);
  const contrib = s.c === "" ? lim.limit : Math.max(0, Number(s.c));
  const years = Math.round(ret - age);
  const rate = Number(s.rate) / 100, tax = Number(s.tax) / 100, raise = Number(s.raise) / 100, bal = Number(s.bal) || 0;
  const err = !(age >= 0 && age < 100) ? "Enter your current age." : !(ret > age && ret <= 100) ? "Retirement age must be after your current age." : !(magi >= 0) || s.magi === "" ? "Enter your modified adjusted gross income (MAGI)." : !(rate > -0.5 && rate < 0.3) ? "Enter an expected return between −50% and 30%." : null;
  const rows = err ? [] : project(bal, contrib, rate, years, age, tax, raise);
  const last = rows[rows.length - 1];
  const over = contrib > lim.limit;
  const max = Math.max(1, ...rows.map((r) => r.balance));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Roth IRA calculator">
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Eligibility (2026)</legend>
            <div className="col-span-2"><label htmlFor="st" className="label">Filing status</label><select id="st" className="field" value={st} onChange={(e) => set("st", e.target.value)}><option value="single">Single / head of household</option><option value="mfj">Married filing jointly</option><option value="mfs">Married filing separately (lived with spouse)</option></select></div>
            <Field id="magi" label="Modified AGI (MAGI)" prefix="$" value={s.magi} onChange={(v) => set("magi", v)} min={0} />
            <Field id="comp" label="Taxable compensation" prefix="$" value={s.comp} onChange={(v) => set("comp", v)} min={0} hint="Wages / self-employment income" />
            <Field id="other" label="Traditional IRA contributions this year" prefix="$" value={s.other} onChange={(v) => set("other", v)} min={0} hint="Share the same limit" />
          </fieldset>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Growth</legend>
            <Field id="age" label="Current age" value={s.age} onChange={(v) => set("age", v)} min={0} inputMode="numeric" />
            <Field id="ret" label="Retirement age" value={s.ret} onChange={(v) => set("ret", v)} min={0} inputMode="numeric" />
            <Field id="bal" label="Current Roth balance" prefix="$" value={s.bal} onChange={(v) => set("bal", v)} min={0} />
            <Field id="c" label="Yearly contribution" prefix="$" value={s.c === "" ? String(lim.limit) : s.c} onChange={(v) => set("c", v)} min={0} hint="Defaults to your 2026 limit" />
            <Field id="rate" label="Expected return" suffix="%/yr" value={s.rate} onChange={(v) => set("rate", v)} hint="Not guaranteed" />
            <Field id="raise" label="Raise contribution each year" suffix="%" value={s.raise} onChange={(v) => set("raise", v)} min={0} hint="If limits rise" />
            <Field id="tax" label="Tax rate on taxable account" suffix="%" value={s.tax} onChange={(v) => set("tax", v)} min={0} hint="For the comparison" />
          </fieldset>
        </form>
        <ResultCard error={err} label={`Roth IRA balance at ${s.ret}`} value={last ? <span data-testid="balance">{usd(last.balance)}</span> : "–"}>
          {last && <>
            <p className="mt-1 text-sm muted">{years} years of {usd(contrib)}/yr{raise ? ` rising ${s.raise}%/yr` : ""} at {s.rate}%. Qualified withdrawals in retirement are tax-free.</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="2026 contribution limit" v={<span data-testid="limit">{usd(lim.limit)}</span>} />
              <Stat k="Eligibility" v={<span data-testid="elig">{lim.status === "full" ? "Full contribution" : lim.status === "partial" ? "Reduced (phase-out)" : "Not eligible to contribute"}</span>} />
              <Stat k="Total contributed" v={usd(last.contribTotal)} />
              <Stat k="Tax-free growth" v={<span data-testid="growth">{usd(last.balance - last.contribTotal)}</span>} />
              <Stat k={`Taxable account (${s.tax}% on returns)`} v={<span data-testid="taxable">{usd(last.taxable)}</span>} />
              <Stat k="Roth advantage" v={usd(last.balance - last.taxable)} />
            </dl>
            {over && <p className="mt-3 text-sm text-amber-700" data-testid="over">Your yearly contribution is above your 2026 limit of {usd(lim.limit)}. Excess contributions are subject to a 6% excise tax each year unless you withdraw them by the tax-filing deadline.</p>}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step: how your limit was worked out</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Base limit: {usd(LIMIT_2026)}{age >= 50 ? ` + ${usd(CATCHUP_2026)} catch-up (50+)` : ""}, but no more than compensation → {usd(lim.base)}</li>
                <li>Phase-out for this status: MAGI {usd(lim.phase[0])}–{usd(lim.phase[1])}; yours is {usd(magi)}{lim.status === "partial" ? ` → ${Math.round(lim.frac * 1000) / 10}% of the way through` : ""}</li>
                {lim.status === "partial" && <li>Reduced limit = {usd(lim.base)} × (1 − {Math.round(lim.frac * 1000) / 1000}) rounded up to the next $10 (minimum $200) = {usd(lim.reduced)}</li>}
                {Number(s.other) > 0 && <li>Minus traditional IRA contributions: limit {usd(lim.limit)}</li>}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {last && <div>
        <h2 className="text-base font-semibold">Growth by year</h2>
        <svg viewBox="0 0 300 120" className="mt-3 w-full max-w-xl" role="img" aria-label="Bar chart of Roth IRA balance and contributions by year" data-testid="chart">
          {rows.map((r, i) => { const w = 280 / rows.length, h = (r.balance / max) * 100, hc = (r.contribTotal / max) * 100; return <g key={r.age}><rect x={10 + i * w} y={105 - h} width={Math.max(1, w - 1)} height={h} fill="var(--color-brand-500)" fillOpacity={0.35} /><rect x={10 + i * w} y={105 - hc} width={Math.max(1, w - 1)} height={hc} fill="var(--color-brand-600)" /></g>; })}
          <text x={10} y={117} fontSize={8} fill="currentColor">age {age}</text>
          <text x={290} y={117} fontSize={8} textAnchor="end" fill="currentColor">age {ret} · dark = contributions, light = total</text>
        </svg>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Age</th><th className="px-3">Contributions</th><th className="px-3">Roth balance</th><th className="hidden px-3 sm:table-cell">Taxable account</th></tr></thead>
            <tbody>{rows.filter((r, i) => i % 5 === 4 || i === rows.length - 1).map((r) => <tr key={r.age} className="border-t border-[var(--border)]"><td className="px-3 py-1">{r.age}</td><td className="px-3">{usd(r.contribTotal)}</td><td className="px-3">{usd(r.balance)}</td><td className="hidden px-3 sm:table-cell">{usd(r.taxable)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>}
      <div>
        <h2 className="text-base font-semibold">2026 Roth IRA income limits (MAGI)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="limits">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Filing status</th><th className="px-3">Full contribution</th><th className="px-3">Reduced</th><th className="px-3">None</th></tr></thead>
            <tbody>{([["Single / HOH", "single"], ["Married filing jointly", "mfj"], ["Married filing separately*", "mfs"]] as [string, RothStatus][]).map(([lbl, k]) => <tr key={k} className="border-t border-[var(--border)]"><td className="px-3 py-1">{lbl}</td><td className="px-3">{k === "mfs" ? "–" : `under ${usd(PHASE_2026[k][0])}`}</td><td className="px-3">{usd(PHASE_2026[k][0])}–{usd(PHASE_2026[k][1])}</td><td className="px-3">{usd(PHASE_2026[k][1])}+</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">*If you lived with your spouse at any time during the year; otherwise use the single limits. Contribution limit: $7,500 ($8,600 at 50+), or your taxable compensation if less.</p>
      </div>
    </div>
  );
}
