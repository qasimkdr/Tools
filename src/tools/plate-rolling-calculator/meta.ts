import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "plate-rolling-calculator",
  name: "Plate Rolling Calculator",
  title: "Plate Rolling Calculator: Blank Length for Rolled Cylinders",
  description: "Find the flat blank length to roll a cylinder or arc from its inside, outside or mean diameter and plate thickness, with K-factor, plate weight and plate count.",
  short: "Blank length for rolled cylinders and arcs from ID/OD, with weight and plate count.",
  category: "construction",
  primaryKw: "plate rolling calculator",
  keywords: ["blank length calculator rolled cylinder", "stretch out length calculator", "rolled plate length", "cylinder developed length", "sheet metal rolling calculator", "plate roll calculator"],
  related: ["volume-calculator", "cylinder-volume-calculator", "board-foot-calculator", "area-calculator"],
  sources: [
    { name: "Central Steel & Wire: Stretch-out length for rolled cylinders", url: "https://www.centralsteel.com/resource/stretch-out-length-for-rolled-cylinders" },
    { name: "The Chicago Curve (CMRP): Calculating the developed length of a rolled cylinder", url: "https://www.cmrp.com/blog/plate-rolling/calculating-the-developed-length-of-a-rolled-cylinder.html" },
    { name: "The Fabricator: A plate rolling primer", url: "https://www.thefabricator.com/article/bending/a-plate-rolling-primer" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-12T11:22:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-12",
  updated: "2026-12-12",
  icon: "🛢️",
};
export default meta;
