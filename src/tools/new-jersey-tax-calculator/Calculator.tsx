"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { NJ_STATUS_LABEL, SALES_TAX, TABLE_A, TABLE_B, filingThreshold, njIncomeTax, usesTableA, type NjStatus } from "@/lib/njTax";
import { STANDARD_DEDUCTION_2026, taxFor, type Status } from "@/lib/incomeTax";
import { fica } from "@/lib/pay";

const usd = (x: number, d = 0) => (Number.isFinite(x) ? x.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: d, maximumFractionDigits: d }) : "–");
const pct = (x: number, d = 2) => `${(Math.round(x * 10 ** (d + 2)) / 10 ** d).toLocaleString("en-US", { maximumFractionDigits: d })}%`;
const STATUSES = Object.keys(NJ_STATUS_LABEL) as NjStatus[];
const FED: Record<NjStatus, Status> = { single: "single", mfs: "mfs", mfj: "mfj", hoh: "hoh", qss: "mfj" };
const int = (v: string) => Math.max(0, Math.floor(Number(v) || 0));

export default function NewJerseyTaxCalculator() {
  const [s, set] = useUrlState({ st: "single", inc: "75000", a65: "0", bl: "0", vet: "0", dep: "0", stu: "0", pt: "", rent: "", sh: "0", oth: "", fed: "1", buy: "" });
  const status = (STATUSES.includes(s.st as NjStatus) ? s.st : "single") as NjStatus;
  const income = Number(s.inc);
  const err = s.inc === "" || !(income >= 0) ? "Enter your New Jersey gross income (wages from W-2 box 16 plus other taxable income)." : null;
  const people = status === "mfj" ? 2 : 1;
  const r = err ? null : njIncomeTax({ status, income, age65: int(s.a65), blind: int(s.bl), veterans: int(s.vet), dependents: int(s.dep), students: int(s.stu), propertyTax: Number(s.pt) || 0, rent: Number(s.rent) || 0, sharedHomeMfs: s.sh === "1", otherDeductions: Number(s.oth) || 0 });
  const showFed = s.fed === "1";
  const fedTaxable = Math.max(0, income - STANDARD_DEDUCTION_2026[FED[status]]);
  const fed = r && showFed ? taxFor(fedTaxable, FED[status]).tax : 0;
  const f = r && showFed ? fica(income) : { ss: 0, medicare: 0 };
  const takeHome = r ? income - r.tax - fed - f.ss - f.medicare : 0;
  const buy = Number(s.buy);
  const table = usesTableA(status) ? TABLE_A : TABLE_B;
  const countSel = (id: "a65" | "bl" | "vet", label: string) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <select id={id} className="field" value={String(Math.min(int(s[id]), people))} onChange={(e) => set(id, e.target.value)}>
        {Array.from({ length: people + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)}
      </select>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="New Jersey tax calculator">
          <div>
            <label htmlFor="st" className="label">Filing status</label>
            <select id="st" className="field" value={status} onChange={(e) => set("st", e.target.value)}>{STATUSES.map((k) => <option key={k} value={k}>{NJ_STATUS_LABEL[k]}</option>)}</select>
          </div>
          <Field id="inc" label="New Jersey gross income" prefix="$" value={s.inc} onChange={(v) => set("inc", v)} min={0} hint="Yearly; W-2 box 16 (NJ wages) plus interest, business and other NJ-taxable income" />
          <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <legend className="label">Exemptions</legend>
            {countSel("a65", "Age 65 or older")}
            {countSel("bl", "Blind or disabled")}
            {countSel("vet", "Veterans")}
            <Field id="dep" label="Dependents" value={s.dep} onChange={(v) => set("dep", v)} min={0} inputMode="numeric" />
            <Field id="stu" label="Dependents in college" value={s.stu} onChange={(v) => set("stu", v)} min={0} inputMode="numeric" hint="Full-time, under 22" />
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <Field id="pt" label="Property tax paid (homeowners)" prefix="$" value={s.pt} onChange={(v) => set("pt", v)} min={0} />
            <Field id="rent" label="Rent paid (tenants)" prefix="$" value={s.rent} onChange={(v) => set("rent", v)} min={0} hint="18% counts as property tax" />
          </div>
          {status === "mfs" && <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={s.sh === "1"} onChange={(e) => set("sh", e.target.checked ? "1" : "0")} /> Spouse shares the same main home (deduction cap $7,500)</label>}
          <Field id="oth" label="Other NJ deductions (optional)" prefix="$" value={s.oth} onChange={(v) => set("oth", v)} min={0} hint="e.g. medical expenses over 2% of income, alimony paid" />
          <Segmented label="Also estimate federal tax and FICA" value={showFed ? "1" : "0"} onChange={(v) => set("fed", v)} options={[{ id: "1", label: "Yes (2026, standard deduction)" }, { id: "0", label: "NJ only" }]} />
        </form>
        <ResultCard error={err} label="New Jersey income tax" value={r ? <span data-testid="njtax">{usd(r.tax)}</span> : "–"}>
          {r && <>
            <p className="mt-1 text-sm muted">{r.belowThreshold ? `No NJ tax: gross income of ${usd(income)} is at or below the ${usd(filingThreshold(status))} filing threshold for this status.` : `Effective NJ rate ${pct(r.effective)} of gross income; top bracket ${pct(r.marginal, 3)}.`}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="NJ taxable income" v={<span data-testid="taxable">{usd(r.taxable)}</span>} />
              <Stat k="Exemptions" v={usd(r.ex.total)} />
              <Stat k="Property tax deduction" v={usd(r.propDed)} />
              <Stat k="Monthly NJ tax" v={usd(r.tax / 12)} />
              {showFed && <>
                <Stat k="Federal income tax (2026)" v={<span data-testid="fed">{usd(fed)}</span>} />
                <Stat k="Social Security + Medicare" v={usd(f.ss + f.medicare)} />
                <Stat k="Total taxes" v={<span data-testid="total">{usd(r.tax + fed + f.ss + f.medicare)}</span>} />
                <Stat k="Take-home pay (yearly)" v={<span data-testid="takehome">{usd(takeHome)}</span>} />
              </>}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Exemptions: {[r.ex.regular && `regular ${usd(r.ex.regular)}`, r.ex.age && `65+ ${usd(r.ex.age)}`, r.ex.blind && `blind/disabled ${usd(r.ex.blind)}`, r.ex.vet && `veteran ${usd(r.ex.vet)}`, r.ex.dep && `dependents ${usd(r.ex.dep)}`, r.ex.stu && `college ${usd(r.ex.stu)}`].filter(Boolean).join(" + ")} = {usd(r.ex.total)}</li>
                {r.propPaid > 0 && <li>Property tax deduction: {usd(r.propPaid)} paid{Number(s.rent) > 0 ? " (incl. 18% of rent)" : ""}, capped at {usd(status === "mfs" && s.sh === "1" ? 7500 : 15000)} → {usd(r.propDed)}</li>}
                <li>Taxable income: {usd(income)} − {usd(r.ex.total)}{r.propDed ? ` − ${usd(r.propDed)}` : ""}{Number(s.oth) > 0 ? ` − ${usd(Number(s.oth))}` : ""} = {usd(r.taxable)}</li>
                {r.belowThreshold ? <li>Gross income ≤ {usd(filingThreshold(status))}, so no tax is due.</li>
                  : r.rows.map((row) => <li key={row.from}>{pct(row.rate, 3)} × {usd(row.amount)} ({usd(row.from)}–{row.to ? usd(row.to) : "up"}) = {usd(row.tax, 2)}</li>)}
                <li>New Jersey tax = <strong>{usd(r.tax, 2)}</strong> (Table {usesTableA(status) ? "A" : "B"})</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">New Jersey tax brackets: {usesTableA(status) ? "single and married filing separately (Table A)" : "joint, head of household and surviving spouse (Table B)"}</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="brackets">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Taxable income</th><th className="px-3">Rate</th><th className="px-3">Tax on the full bracket</th></tr></thead>
            <tbody>{table.map(([lo, rate], i) => { const hi = table[i + 1]?.[0]; const on = r && !r.belowThreshold && r.taxable > lo && (hi === undefined || r.taxable <= hi);
              return <tr key={lo} className={`border-t border-[var(--border)] ${on ? "font-semibold" : ""}`}><td className="px-3 py-1">{usd(lo)}{hi ? ` – ${usd(hi)}` : " and over"}</td><td className="px-3">{pct(rate, 3)}</td><td className="px-3">{hi ? usd((hi - lo) * rate, 2) : "–"}</td></tr>; })}</tbody>
          </table>
        </div>
      </div>
      <div className="max-w-md">
        <h2 className="text-base font-semibold">New Jersey sales tax (6.625%)</h2>
        <div className="mt-3"><Field id="buy" label="Purchase price" prefix="$" value={s.buy} onChange={(v) => set("buy", v)} min={0} /></div>
        {buy > 0 && <p className="mt-2 text-sm" data-testid="sales">Sales tax {usd(Math.round(buy * SALES_TAX * 100) / 100, 2)} · total {usd(buy + Math.round(buy * SALES_TAX * 100) / 100, 2)}</p>}
      </div>
    </div>
  );
}
