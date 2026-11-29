import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "octagon-calculator",
  name: "Octagon Calculator",
  title: "Octagon Calculator: Area, Side, Perimeter and Diagonals",
  description: "Find a regular octagon's area, side, perimeter, apothem, circumradius, diagonals and widths from any one measurement, with building angles and a cost estimate.",
  short: "Regular octagon area, side, perimeter, radii, diagonals and widths from one value.",
  category: "math",
  primaryKw: "octagon calculator",
  keywords: ["area of an octagon", "octagon area calculator", "octagon side length calculator", "octagon perimeter", "octagon apothem", "how to cut an octagon"],
  related: ["area-calculator", "square-footage-calculator", "right-triangle-calculator", "hypotenuse-calculator", "decking-calculator"],
  sources: [
    { name: "Wikipedia: Octagon (regular octagon formulas)", url: "https://en.wikipedia.org/wiki/Octagon" },
    { name: "Wolfram MathWorld: Regular octagon", url: "https://mathworld.wolfram.com/RegularOctagon.html" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-16T20:02:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-16",
  updated: "2026-12-16",
  icon: "🛑",
};
export default meta;
