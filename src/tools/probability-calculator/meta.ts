import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "probability-calculator",
  name: "Probability Calculator",
  title: "Probability Calculator: And, Or, Not, Given and Repeats",
  description: "Calculate the probability of A and B, A or B, neither, exactly one and conditional probability for two events, the chance over repeated tries, and odds.",
  short: "P(A and B), P(A or B), conditional, neither, repeated tries and odds, with steps.",
  category: "math",
  primaryKw: "probability calculator",
  keywords: ["how to calculate probability", "chance calculator", "how to calculate chance", "conditional probability calculator", "probability of at least one", "independent events calculator"],
  related: ["binomial-distribution-calculator", "hypergeometric-calculator", "normal-cdf-calculator", "random-number-generator", "percent-calculator"],
  sources: [
    { name: "Introductory Statistics (Saylor), 3.2: Complements, intersections and unions", url: "https://saylordotorg.github.io/text_introductory-statistics/s07-02-complements-intersections-and-.html" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-19T20:20:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-19",
  updated: "2026-12-19",
  icon: "🎲",
};
export default meta;
