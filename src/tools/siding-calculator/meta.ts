import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "siding-calculator",
  name: "Siding Calculator",
  title: "Siding Calculator: Squares, Square Feet and Pieces",
  description: "Estimate how much siding you need: wall and gable area minus windows and doors, plus waste, in squares and square feet, with lap siding pieces and cost.",
  short: "Siding squares from walls and gables minus openings, with waste, pieces and cost.",
  category: "construction",
  primaryKw: "siding calculator",
  keywords: ["vinyl siding calculator", "how much siding do i need", "siding square footage calculator", "siding squares calculator", "hardie board calculator", "lap siding calculator"],
  related: ["square-footage-calculator", "soffit-calculator", "roofing-calculator", "stud-calculator", "wainscoting-calculator"],
  sources: [
    { name: "Inch Calculator: Siding squares calculator (method)", url: "https://www.inchcalculator.com/siding-squares-calculator/" },
    { name: "Kaycan: Vinyl siding estimator", url: "https://kaycan.com/estimator/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-20T10:25:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-20",
  updated: "2026-12-20",
  icon: "🧱",
};
export default meta;
