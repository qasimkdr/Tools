import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "draw-length-calculator",
  name: "Draw Length Calculator",
  title: "Draw Length Calculator: Wingspan ÷ 2.5 for Any Bow",
  description: "Estimate your bow draw length from wingspan (÷ 2.5), height or a measurement at full draw, in inches or cm, with arrow length for compound and recurve bows.",
  short: "Archery draw length from wingspan, height or full-draw measurement, plus arrow length.",
  category: "education",
  primaryKw: "draw length calculator",
  keywords: ["bow draw length calculator", "how to measure draw length", "draw length chart", "wingspan draw length", "compound bow draw length", "recurve draw length", "arrow length calculator"],
  related: ["arrow-speed-calculator", "dunk-calculator", "height-calculator", "target-heart-rate-calculator"],
  sources: [
    { name: "Archery360: Archery lingo, draw length", url: "https://archery360.com/2026/05/21/dialing-in-your-draw-length/" },
    { name: "Archery360: How long should your arrows be?", url: "https://archery360.com/2026/05/26/how-long-should-your-arrows-be/" },
    { name: "Outdoor Life: How to measure draw length", url: "https://www.outdoorlife.com/how-to-measure-draw-length/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-23T20:30:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-23",
  updated: "2026-12-23",
  icon: "🏹",
};
export default meta;
