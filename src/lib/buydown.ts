/**
 * Mortgage rate buydowns. Payments are principal + interest on a fully amortizing fixed loan:
 * M = L·i / (1 − (1 + i)^−n), i = annual rate / 12, n = months.
 * Temporary buydown: in year k the borrower pays the payment at (note rate − reduction_k); the buydown fund
 * (often a seller credit) covers the difference, so its cost = Σ (note payment − reduced payment) × 12.
 * Permanent buydown: discount points (1 point = 1% of the loan) buy a lower note rate for the whole loan.
 */
export function pmt(loan: number, ratePct: number, months: number): number {
  if (!(loan > 0) || !(months > 0)) return NaN;
  const i = ratePct / 100 / 12;
  if (i === 0) return loan / months;
  return (loan * i) / (1 - Math.pow(1 + i, -months));
}

export const TEMP_TYPES: Record<string, { label: string; cuts: number[] }> = {
  "321": { label: "3-2-1", cuts: [3, 2, 1] },
  "21": { label: "2-1", cuts: [2, 1] },
  "11": { label: "1-1", cuts: [1, 1] },
  "10": { label: "1-0", cuts: [1] },
};

export type BuydownYear = { year: number; rate: number; payment: number; savingMonthly: number; savingYear: number };

/** Year-by-year schedule for a temporary buydown; cuts = rate reductions (percentage points) for years 1, 2, … */
export function temporarySchedule(loan: number, noteRate: number, months: number, cuts: number[]): { years: BuydownYear[]; notePayment: number; cost: number } {
  const notePayment = pmt(loan, noteRate, months);
  const years: BuydownYear[] = [];
  let cost = 0;
  cuts.forEach((c, k) => {
    const rate = Math.max(0, noteRate - c);
    const payment = pmt(loan, rate, months);
    const savingMonthly = notePayment - payment;
    cost += savingMonthly * 12;
    years.push({ year: k + 1, rate, payment, savingMonthly, savingYear: savingMonthly * 12 });
  });
  years.push({ year: cuts.length + 1, rate: noteRate, payment: notePayment, savingMonthly: 0, savingYear: 0 });
  return { years, notePayment, cost };
}

/** Total interest paid over the first `months` of a loan at ratePct. */
export function interestPaid(loan: number, ratePct: number, termMonths: number, months: number): number {
  const m = pmt(loan, ratePct, termMonths), i = ratePct / 100 / 12;
  let bal = loan, interest = 0;
  for (let k = 0; k < Math.min(months, termMonths); k++) { const int = bal * i; interest += int; bal -= m - int; }
  return interest;
}

/** Permanent buydown with discount points: cost, monthly saving, break-even month and net saving after `keepYears`. */
export function permanent(loan: number, noteRate: number, newRate: number, months: number, points: number, keepYears: number) {
  const cost = (points / 100) * loan;
  const before = pmt(loan, noteRate, months), after = pmt(loan, newRate, months);
  const saving = before - after;
  const breakEven = saving > 0 ? cost / saving : Infinity;
  const keepMonths = Math.round(keepYears * 12);
  const paymentSavings = saving * Math.min(keepMonths, months);
  const interestSaved = interestPaid(loan, noteRate, months, keepMonths) - interestPaid(loan, newRate, months, keepMonths);
  return { cost, before, after, saving, breakEven, paymentSavings, net: paymentSavings - cost, interestSaved };
}
