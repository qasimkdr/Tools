import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "new-jersey-tax-calculator",
  name: "New Jersey Tax Calculator",
  title: "New Jersey Tax Calculator: NJ Income Tax and Take-Home",
  description: "Estimate New Jersey state income tax with the NJ-1040 brackets, exemptions and property tax deduction, plus federal tax, FICA and take-home pay for 2026.",
  short: "NJ income tax by bracket with exemptions, property tax deduction and take-home.",
  category: "finance",
  primaryKw: "new jersey tax calculator",
  keywords: ["income tax estimator nj", "nj income tax calculator", "new jersey state income tax", "nj tax brackets", "nj take home pay calculator", "new jersey sales tax"],
  related: ["income-tax-calculator", "paycheck-calculator", "modified-adjusted-gross-income-calculator", "llc-tax-calculator", "overtime-calculator"],
  sources: [
    { name: "NJ Division of Taxation: Gross Income Tax overview (rates, exemptions, filing thresholds)", url: "https://www.nj.gov/treasury/taxation/git_over.shtml" },
    { name: "NJ Division of Taxation: Property tax deduction/credit", url: "https://nj.gov/treasury/taxation/njit35.shtml" },
    { name: "NJ Division of Taxation: Tax rate schedules and tables", url: "https://nj.gov/treasury/taxation/taxtables.shtml" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-08T15:54:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-08",
  updated: "2026-12-08",
  icon: "🧾",
};
export default meta;
