"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { NJ_EITC_RATE, NJ_STATUS_LABEL, PAYROLL_2026, SALES_TAX, TABLE_A, TABLE_B, filingThreshold, njGrossFromWages, njIncomeTax, njPayroll, usesTableA, type NjStatus } from "@/lib/njTax";
import { STANDARD_DEDUCTION_2026, taxFor, type Status } from "@/lib/incomeTax";
import { fica } from "@/lib/pay";

const usd = (x: number, d = 0) => (Number.isFinite(x) ? x.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: d, maximumFractionDigits: d }) : "–");
const pct = (x: number, d = 2) => `${(Math.round(x * 10 ** (d + 2)) / 10 ** d).toLocaleString("en-US", { maximumFractionDigits: d })}%`;
const STATUSES = Object.keys(NJ_STATUS_LABEL) as NjStatus[];
const FED: Record<NjStatus, Status> = { single: "single", mfs: "mfs", mfj: "mfj", hoh: "hoh", qss: "mfj" };
const int = (v: string) => Math.max(0, Math.floor(Number(v) || 0));
const FREQ = { 52: "Weekly", 26: "Every two weeks", 24: "Twice a month", 12: "Monthly" } as const;

export default function NewJerseyTaxCalculator() {
  const [s, set] = useUrlState({ st: "single", inc: "75000", ot: "", k4: "", k3: "", eitc: "", pf: "26", a65: "0", bl: "0", vet: "0", dep: "0", stu: "0", pt: "", rent: "", sh: "0", oth: "", fed: "1", buy: "" });
  const status = (STATUSES.includes(s.st as NjStatus) ? s.st : "single") as NjStatus;
  const wages = Number(s.inc), k401 = Number(s.k4) || 0, k403 = Number(s.k3) || 0, other = Number(s.ot) || 0;
  const income = njGrossFromWages(wages, k401, other);
  const err = s.inc === "" || !(wages >= 0) ? "Enter your yearly wages (gross pay before any deductions), or 0 if you have only other income."
    : k401 < 0 || k403 < 0 || k401 + k403 > wages ? "Retirement contributions must be between 0 and your wages." : null;
  const people = status === "mfj" ? 2 : 1;
  const r = err ? null : njIncomeTax({ status, income, age65: int(s.a65), blind: int(s.bl), veterans: int(s.vet), dependents: int(s.dep), students: int(s.stu), propertyTax: Number(s.pt) || 0, rent: Number(s.rent) || 0, sharedHomeMfs: s.sh === "1", otherDeductions: Number(s.oth) || 0 });
  const showFed = s.fed === "1";
  const fedTaxable = Math.max(0, wages - k401 - k403 + other - STANDARD_DEDUCTION_2026[FED[status]]);
  const fed = r && showFed ? taxFor(fedTaxable, FED[status]).tax : 0;
  const f = r && showFed ? fica(wages) : { ss: 0, medicare: 0 };
  const pay = r ? njPayroll(wages) : { tdi: 0, fli: 0, ui: 0, total: 0 };
  const eitc = Math.max(0, Number(s.eitc) || 0) * NJ_EITC_RATE;
  const njNet = r ? r.tax - eitc : 0; // negative = refund (the NJ EITC is refundable)
  const taxes = njNet + fed + f.ss + f.medicare + pay.total;
  const takeHome = r ? wages + other - k401 - k403 - taxes : 0;
  const per = (Number(s.pf) in FREQ ? Number(s.pf) : 26) as keyof typeof FREQ;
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
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="New Jersey tax calculator">
          <div>
            <label htmlFor="st" className="label">Filing status</label>
            <select id="st" className="field" value={status} onChange={(e) => set("st", e.target.value)}>{STATUSES.map((k) => <option key={k} value={k}>{NJ_STATUS_LABEL[k]}</option>)}</select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field id="inc" label="Yearly wages (gross)" prefix="$" value={s.inc} onChange={(v) => set("inc", v)} min={0} hint="Before taxes and deductions" />
            <Field id="ot" label="Other NJ income" prefix="$" value={s.ot} onChange={(v) => set("ot", v)} min={0} hint="Interest, business, rental (optional)" />
            <Field id="k4" label="401(k) contributions" prefix="$" value={s.k4} onChange={(v) => set("k4", v)} min={0} hint="Excluded from NJ and federal income" />
            <Field id="k3" label="403(b) / 457 contributions" prefix="$" value={s.k3} onChange={(v) => set("k3", v)} min={0} hint="Federal only: still taxed by NJ" />
          </div>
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
          <div className="grid grid-cols-2 gap-3">
            <Field id="eitc" label="Federal EITC (optional)" prefix="$" value={s.eitc} onChange={(v) => set("eitc", v)} min={0} hint="NJ adds 40% of it" />
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="pf" className="label">Pay frequency</label>
              <select id="pf" className="field" value={per} onChange={(e) => set("pf", e.target.value)}>{Object.entries(FREQ).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            </div>
          </div>
          <Segmented label="Also estimate federal tax and FICA" value={showFed ? "1" : "0"} onChange={(v) => set("fed", v)} options={[{ id: "1", label: "Yes (2026, standard deduction)" }, { id: "0", label: "NJ only" }]} />
        </form>
        <ResultCard error={err} label="New Jersey income tax" value={r ? <span data-testid="njtax">{usd(r.tax)}</span> : "–"}>
          {r && <>
            <p className="mt-1 text-sm muted">{r.belowThreshold ? `No NJ tax: gross income of ${usd(income)} is at or below the ${usd(filingThreshold(status))} filing threshold for this status.` : `Effective NJ rate ${pct(r.effective)} of gross income; top bracket ${pct(r.marginal, 3)}.`}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="NJ taxable income" v={<span data-testid="taxable">{usd(r.taxable)}</span>} />
              <Stat k="Exemptions" v={usd(r.ex.total)} />
              <Stat k="Property tax deduction" v={usd(r.propDed)} />
              <Stat k="NJ payroll (TDI, FLI, UI)" v={<span data-testid="payroll">{usd(pay.total, 2)}</span>} />
              {eitc > 0 && <Stat k="NJ Earned Income Credit" v={<span data-testid="eitc">−{usd(eitc)}</span>} />}
              {showFed && <>
                <Stat k="Federal income tax (2026)" v={<span data-testid="fed">{usd(fed)}</span>} />
                <Stat k="Social Security + Medicare" v={usd(f.ss + f.medicare)} />
                <Stat k="Total taxes" v={<span data-testid="total">{usd(taxes)}</span>} />
                <Stat k="Take-home pay (yearly)" v={<span data-testid="takehome">{usd(takeHome)}</span>} />
              </>}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>Exemptions: {[r.ex.regular && `regular ${usd(r.ex.regular)}`, r.ex.age && `65+ ${usd(r.ex.age)}`, r.ex.blind && `blind/disabled ${usd(r.ex.blind)}`, r.ex.vet && `veteran ${usd(r.ex.vet)}`, r.ex.dep && `dependents ${usd(r.ex.dep)}`, r.ex.stu && `college ${usd(r.ex.stu)}`].filter(Boolean).join(" + ")} = {usd(r.ex.total)}</li>
                {r.propPaid > 0 && <li>Property tax deduction: {usd(r.propPaid)} paid{Number(s.rent) > 0 ? " (incl. 18% of rent)" : ""}, capped at {usd(status === "mfs" && s.sh === "1" ? 7500 : 15000)} → {usd(r.propDed)}</li>}
                <li>NJ gross income: {usd(wages)} wages{k401 ? ` − ${usd(k401)} 401(k)` : ""}{other ? ` + ${usd(other)} other` : ""} = {usd(income)}{k403 ? ` (403(b)/457 of ${usd(k403)} stays taxable in NJ)` : ""}</li>
                <li>Taxable income: {usd(income)} − {usd(r.ex.total)}{r.propDed ? ` − ${usd(r.propDed)}` : ""}{Number(s.oth) > 0 ? ` − ${usd(Number(s.oth))}` : ""} = {usd(r.taxable)}</li>
                {r.belowThreshold ? <li>Gross income ≤ {usd(filingThreshold(status))}, so no tax is due.</li>
                  : r.rows.map((row) => <li key={row.from}>{pct(row.rate, 3)} × {usd(row.amount)} ({usd(row.from)}–{row.to ? usd(row.to) : "up"}) = {usd(row.tax, 2)}</li>)}
                <li>New Jersey tax = <strong>{usd(r.tax, 2)}</strong> (Table {usesTableA(status) ? "A" : "B"}){eitc > 0 ? `; minus NJ EITC 40% × ${usd(Number(s.eitc))} = ${usd(eitc)} → ${njNet < 0 ? `refund ${usd(-njNet)}` : usd(njNet)}` : ""}</li>
                <li>Payroll: TDI 0.19% + FLI 0.23% of {usd(Math.min(wages, PAYROLL_2026.diBase))} and UI 0.425% of {usd(Math.min(wages, PAYROLL_2026.uiBase))} = {usd(pay.total, 2)}</li>
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
      {r && showFed && <div>
        <h2 className="text-base font-semibold">Per paycheck ({FREQ[per].toLowerCase()}, {per} pay periods)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="paycheck">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Item</th><th className="px-3">Per paycheck</th><th className="px-3">Per year</th></tr></thead>
            <tbody>{([["Gross wages", wages], ["401(k) / 403(b) / 457", -(k401 + k403)], ["Federal income tax", -fed], ["Social Security", -f.ss], ["Medicare", -f.medicare], ["NJ income tax" + (eitc > 0 ? " (after EITC)" : ""), -njNet], ["NJ disability (TDI)", -pay.tdi], ["NJ family leave (FLI)", -pay.fli], ["NJ unemployment/workforce", -pay.ui], ["Take-home pay", wages - k401 - k403 - (taxes)]] as [string, number][]).map(([k, v], i, a) => (
              <tr key={k} className={`border-t border-[var(--border)] ${i === 0 || i === a.length - 1 ? "font-semibold" : ""}`}><td className="px-3 py-1">{k}</td><td className="px-3">{usd(v / per, 2)}</td><td className="px-3">{usd(v)}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Assumes even pay all year and wages only (other income isn&apos;t paid through payroll). Actual withholding depends on your W-4 and NJ-W4.</p>
      </div>}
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
