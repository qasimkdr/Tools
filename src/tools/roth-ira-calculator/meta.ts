import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "roth-ira-calculator",
  name: "Roth IRA Calculator",
  title: "Roth IRA Calculator 2026: Limits, Eligibility and Growth",
  description: "See how much you can put in a Roth IRA for 2026 from your MAGI and filing status, and how it could grow by retirement compared with a taxable account.",
  short: "2026 Roth IRA limit from your income, plus tax-free growth vs a taxable account.",
  category: "finance",
  primaryKw: "roth ira calculator",
  keywords: ["roth calculator", "ira calculator roth", "roth ira estimator", "roth ira return calculator", "roth ira income limits 2026", "roth ira contribution limit"],
  related: ["401k-calculator", "how-long-will-retirement-savings-last-calculator", "modified-adjusted-gross-income-calculator", "rmd-calculator", "interest-calculator"],
  sources: [
    { name: "IRS: 401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500", url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" },
    { name: "IRS Publication 590-A: Contributions to IRAs (reduced Roth limit worksheet)", url: "https://www.irs.gov/publications/p590a" },
    { name: "IRS: Retirement topics — IRA contribution limits", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-17T11:47:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-17",
  updated: "2026-12-17",
  icon: "🌱",
};
export default meta;
