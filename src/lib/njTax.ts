/**
 * New Jersey Gross Income Tax (NJ-1040), rate schedules in effect since tax year 2020 (Tables A & B), pure functions.
 * Table A: single, married/CU partner filing separately. Table B: married/CU couple filing jointly, head of household,
 * qualifying surviving spouse. No tax if NJ gross income ≤ $10,000 (A) / $20,000 (B).
 */
export type NjStatus = "single" | "mfs" | "mfj" | "hoh" | "qss";
export const NJ_STATUS_LABEL: Record<NjStatus, string> = {
  single: "Single", mfj: "Married/CU couple filing jointly", mfs: "Married/CU partner filing separately", hoh: "Head of household", qss: "Qualifying surviving spouse",
};
export const TABLE_A: [number, number][] = [[0, 0.014], [20000, 0.0175], [35000, 0.035], [40000, 0.05525], [75000, 0.0637], [500000, 0.0897], [1000000, 0.1075]];
export const TABLE_B: [number, number][] = [[0, 0.014], [20000, 0.0175], [50000, 0.0245], [70000, 0.035], [80000, 0.05525], [150000, 0.0637], [500000, 0.0897], [1000000, 0.1075]];
export const usesTableA = (s: NjStatus) => s === "single" || s === "mfs";
export const filingThreshold = (s: NjStatus) => (usesTableA(s) ? 10000 : 20000);
export const SALES_TAX = 0.06625;
export const PROPERTY_TAX_CAP = 15000; // $7,500 for spouses filing separately who share a main home
export const TENANT_RENT_SHARE = 0.18; // 18% of rent counts as property tax paid

export type Row = { rate: number; from: number; to: number | null; amount: number; tax: number };
export function njTaxFor(taxable: number, s: NjStatus) {
  const b = usesTableA(s) ? TABLE_A : TABLE_B; const rows: Row[] = []; let tax = 0, marginal = b[0][1];
  for (let i = 0; i < b.length; i++) {
    const [lo, rate] = b[i], hi = i + 1 < b.length ? b[i + 1][0] : null;
    if (taxable <= lo) break;
    const amount = (hi === null ? taxable : Math.min(taxable, hi)) - lo, t = amount * rate;
    tax += t; marginal = rate; rows.push({ rate, from: lo, to: hi, amount, tax: t });
  }
  return { tax, rows, marginal };
}

export type ExemptIn = { status: NjStatus; age65: number; blind: number; veterans: number; dependents: number; students: number };
/** Personal exemptions (NJ-1040 lines 6–12): $1,000 each for you and a joint spouse; +$1,000 per person 65+; +$1,000 per
 *  blind/disabled; $6,000 per veteran; $1,500 per dependent; +$1,000 per dependent full-time student under 22. */
export function exemptions(e: ExemptIn) {
  const people = e.status === "mfj" ? 2 : 1;
  const regular = 1000 * people, age = 1000 * Math.min(e.age65, people), blind = 1000 * Math.min(e.blind, people);
  const vet = 6000 * Math.min(e.veterans, people), dep = 1500 * e.dependents, stu = 1000 * Math.min(e.students, e.dependents);
  return { regular, age, blind, vet, dep, stu, total: regular + age + blind + vet + dep + stu };
}

export type NjIn = ExemptIn & { income: number; propertyTax: number; rent: number; sharedHomeMfs: boolean; otherDeductions: number };
export function njIncomeTax(i: NjIn) {
  const ex = exemptions(i);
  const cap = i.status === "mfs" && i.sharedHomeMfs ? PROPERTY_TAX_CAP / 2 : PROPERTY_TAX_CAP;
  const propPaid = Math.max(0, i.propertyTax) + TENANT_RENT_SHARE * Math.max(0, i.rent);
  const propDed = Math.min(propPaid, cap);
  const taxable = Math.max(0, i.income - ex.total - propDed - Math.max(0, i.otherDeductions));
  const belowThreshold = i.income <= filingThreshold(i.status);
  const t = njTaxFor(taxable, i.status);
  const tax = belowThreshold ? 0 : t.tax;
  return { ex, propPaid, propDed, taxable, belowThreshold, tax, rows: t.rows, marginal: belowThreshold ? 0 : t.marginal, effective: i.income > 0 ? tax / i.income : 0 };
}
