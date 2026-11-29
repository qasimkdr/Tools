import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "rim-offset-calculator",
  name: "Rim Offset Calculator",
  title: "Rim Offset Calculator: Poke, Inner Clearance, Backspacing",
  description: "Compare your current and new wheels by width, offset and spacer to see poke and inner clearance changes, and convert offset (ET) to backspacing and back.",
  short: "Wheel poke and inner clearance from width, offset and spacers; ET ↔ backspacing.",
  category: "science",
  primaryKw: "rim offset calculator",
  keywords: ["wheel offset calculator", "backspacing calculator", "offset to backspacing", "wheel poke calculator", "et offset calculator", "wheel fitment calculator"],
  related: ["tire-size-calculator", "nm-to-ft-lb", "horsepower-calculator", "quarter-mile-calculator"],
  sources: [
    { name: "AmericanTrucks: Wheel offset calculator and backspacing tool", url: "https://www.americantrucks.com/wheel-offset-calculator.html" },
    { name: "Tire Wheel Guide: Wheel offset calculator", url: "https://tirewheelguide.com/calculator/offset/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-12T11:22:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-12",
  updated: "2026-12-12",
  icon: "🛞",
};
export default meta;
