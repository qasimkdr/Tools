import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "numerical-expression-calculator",
  name: "Numerical Expression Calculator",
  title: "Numerical Expression Calculator: Order of Operations Steps",
  description: "Evaluate any numerical expression with brackets, exponents, fractions and decimals, step by step in order of operations (PEMDAS/BODMAS), with exact answers.",
  short: "Evaluate expressions step by step with PEMDAS, exact fractions and decimals.",
  category: "math",
  primaryKw: "numerical expression calculator",
  keywords: ["order of operations calculator", "pemdas calculator", "evaluate the expression calculator", "bodmas calculator", "simplify numerical expressions", "expression calculator with steps"],
  related: ["fraction-calculator", "exponent-calculator", "decimals-calculator", "percent-calculator", "square-root-calculator"],
  sources: [
    { name: "OpenStax Prealgebra, 2.1: Use the language of algebra (order of operations)", url: "https://openstax.org/books/prealgebra/pages/2-1-use-the-language-of-algebra" },
    { name: "OpenStax Prealgebra, 2.2: Evaluate, simplify and translate expressions", url: "https://openstax.org/books/prealgebra/pages/2-2-evaluate-simplify-and-translate-expressions" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-14T17:50:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-14",
  updated: "2026-12-14",
  icon: "🧮",
};
export default meta;
