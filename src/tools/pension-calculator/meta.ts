import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "pension-calculator",
  name: "Pension Calculator",
  title: "Pension Calculator: Defined Benefit Pension and Lump Sum",
  description: "Estimate a defined-benefit pension from final average salary, years of service and multiplier, with COLA raises, today's value and a lump-sum comparison.",
  short: "Pension from salary × years × multiplier, COLA, present value and lump-sum check.",
  category: "finance",
  primaryKw: "pension calculator",
  keywords: ["pension plans calculator", "defined benefit pension calculator", "pension estimate", "pension lump sum vs monthly", "final average salary pension", "pension multiplier"],
  related: ["how-long-will-retirement-savings-last-calculator", "401k-calculator", "rmd-calculator", "npv-calculator", "income-tax-calculator"],
  sources: [
    { name: "Pennsylvania SERS: Defined benefit pension formula", url: "https://sers.pa.gov/DefinedBenefitPlan-ActiveMembers-Formula.html" },
    { name: "Michigan ORS: Estimating your pension", url: "https://www.michigan.gov/orsstatedb/countdown/estimating-your-pension" },
    { name: "Equable Institute: How to calculate your pension", url: "https://equable.org/how-to-calculate-your-pension/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-19T20:20:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-19",
  updated: "2026-12-19",
  icon: "🏦",
};
export default meta;
