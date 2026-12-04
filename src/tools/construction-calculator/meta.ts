import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "construction-calculator",
  name: "Construction Calculator",
  title: "Construction Calculator: Feet, Inches and Fractions",
  description: "Add, subtract, multiply and divide feet, inches and fractions, get area and volume, convert to decimal feet and metric, and solve rise, run and diagonal.",
  short: "Feet-inch-fraction math, area, volume, metric conversion and rise/run/diagonal.",
  category: "construction",
  primaryKw: "construction calculator",
  keywords: ["feet and inches calculator", "construction master calculator online", "fraction calculator for construction", "inch fraction calculator", "feet inch calculator", "decimal feet to inches", "rise run diagonal calculator"],
  related: ["fraction-calculator", "linear-feet-calculator", "square-footage-calculator", "rafter-length-calculator", "board-foot-calculator", "cubic-yard-calculator"],
  sources: [
    { name: "NIST Handbook 44 (2026), Appendix C: General tables of units of measurement", url: "https://www.nist.gov/document/2026-nist-handbook-44-appendix-c" },
    { name: "NIST: Approximate conversions from U.S. customary measures to metric", url: "https://www.nist.gov/pml/weights-and-measures/approximate-conversions-us-customary-measures-metric" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-22T13:56:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-22",
  updated: "2026-12-22",
  icon: "📐",
};
export default meta;
