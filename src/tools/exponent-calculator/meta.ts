import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "exponent-calculator",
  name: "Exponent Calculator",
  title: "Exponent Calculator: Powers, Roots and Exponent Rules",
  description: "Raise any number to a power (negative, decimal or fraction), get exact big integers, solve for the base or exponent, and simplify to a single positive exponent.",
  short: "Powers with exact results, solve base or exponent, and simplify with exponent rules.",
  category: "math",
  primaryKw: "exponent calculator",
  keywords: ["exponents calculator", "rewrite using a single positive exponent calculator", "power calculator", "negative exponent calculator", "fractional exponent calculator", "exponent rules"],
  related: ["scientific-notation-calculator", "simplify-radicals-calculator", "square-root-calculator", "fraction-calculator", "binary-calculator"],
  sources: [
    { name: "OpenStax Intermediate Algebra 2e, 5.2: Properties of exponents and scientific notation", url: "https://openstax.org/books/intermediate-algebra-2e/pages/5-2-properties-of-exponents-and-scientific-notation" },
    { name: "OpenStax College Algebra, 1.2: Exponents and scientific notation", url: "https://openstax.org/books/college-algebra/pages/1-2-exponents-and-scientific-notation" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-12T11:22:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-12",
  updated: "2026-12-12",
  icon: "🔢",
};
export default meta;
