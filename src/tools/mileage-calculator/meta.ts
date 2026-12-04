import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "mileage-calculator",
  name: "Mileage Calculator",
  title: "Mileage Calculator 2026: IRS Rates, Deduction and Log",
  description: "Calculate mileage reimbursement or deduction with the 2026 IRS rates (72.5¢, then 76¢ from July 1), medical and charity rates, round trips and a trip log.",
  short: "Mileage reimbursement or deduction at the 2026 IRS rates, with a dated trip log.",
  category: "finance",
  primaryKw: "mileage calculator",
  keywords: ["mileage calculator 2026", "calculate mileage", "mileage reimbursement calculator", "irs mileage rate 2026", "mileage deduction calculator", "medical mileage rate", "charity mileage rate"],
  related: ["income-tax-calculator", "llc-tax-calculator", "speed-calculator", "paycheck-calculator", "overtime-calculator"],
  sources: [
    { name: "IRS: Standard mileage rates (all years)", url: "https://www.irs.gov/tax-professionals/standard-mileage-rates" },
    { name: "IRS: 2026 business standard mileage rate (IR-2025-128)", url: "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents" },
    { name: "IRS Topic 510: Business use of car", url: "https://www.irs.gov/taxtopics/tc510" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-22T13:56:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-22",
  updated: "2026-12-22",
  icon: "🚗",
};
export default meta;
