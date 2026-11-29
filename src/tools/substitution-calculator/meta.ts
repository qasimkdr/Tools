import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "substitution-calculator",
  name: "Substitution Method Calculator",
  title: "Substitution Method Calculator: Solve Systems With Steps",
  description: "Solve systems of 2 or 3 linear equations by substitution with every step shown, exact fractions, a check of the answer and a graph of the two lines.",
  short: "Solve 2×2 and 3×3 linear systems by substitution, with steps and a graph.",
  category: "math",
  primaryKw: "substitution calculator",
  keywords: ["substitution method calculator", "solve by substitution calculator", "system of equations calculator", "solving systems of equations by substitution", "linear equations solver with steps", "3 variable system solver"],
  related: ["matrix-inverse-calculator", "fraction-calculator", "proportion-calculator", "partial-fraction-calculator", "ratio-calculator"],
  sources: [
    { name: "OpenStax College Algebra, 7.1: Systems of linear equations: two variables", url: "https://openstax.org/books/college-algebra/pages/7-1-systems-of-linear-equations-two-variables" },
    { name: "OpenStax Elementary Algebra 2e, 5.2: Solving systems of equations by substitution", url: "https://openstax.org/books/elementary-algebra-2e/pages/5-2-solving-systems-of-equations-by-substitution" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-09T18:39:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-09",
  updated: "2026-12-09",
  icon: "🔁",
};
export default meta;
