import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "odds-risk-calculator",
  name: "Odds Ratio and Relative Risk Calculator",
  title: "Odds Ratio and Relative Risk Calculator (2×2, 95% CI)",
  description: "Calculate the odds ratio and relative risk from a 2×2 table with 90%, 95% or 99% confidence intervals, risk difference, NNT or NNH, and a p-value.",
  short: "Odds ratio, relative risk, confidence intervals, risk difference, NNT and p-value.",
  category: "math",
  primaryKw: "odds risk calculator",
  keywords: ["odds ratio calculator", "relative risk calculator", "risk ratio calculator", "2x2 table calculator", "odds ratio confidence interval", "number needed to treat calculator"],
  related: ["confidence-interval-calculator", "probability-calculator", "binomial-distribution-calculator", "normal-cdf-calculator", "percent-calculator"],
  sources: [
    { name: "StatPearls (NCBI Bookshelf): Odds ratio", url: "https://www.ncbi.nlm.nih.gov/books/NBK431098/" },
    { name: "MedCalc: Relative risk calculator (methods, zero-cell correction)", url: "https://www.medcalc.org/en/calc/relative_risk.php" },
    { name: "University of Pittsburgh: Odds ratios and relative risks", url: "https://sites.pitt.edu/~weeks/odds_ratio.html" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-21T09:10:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-21",
  updated: "2026-12-21",
  icon: "📊",
};
export default meta;
