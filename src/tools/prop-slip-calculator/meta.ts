import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "prop-slip-calculator",
  name: "Prop Slip Calculator",
  title: "Prop Slip Calculator: Boat Propeller Slip, Speed and Pitch",
  description: "Calculate boat propeller slip from pitch, engine RPM, gear ratio and actual speed, or the speed at a given slip and the pitch you need, in mph, km/h or knots.",
  short: "Propeller slip %, theoretical and expected speed, and pitch needed (mph, km/h, kn).",
  category: "science",
  primaryKw: "prop slip calculator",
  keywords: ["propeller slip calculator", "boat prop slip", "prop pitch calculator", "boat speed calculator rpm pitch", "theoretical boat speed", "prop slip formula"],
  related: ["gear-ratio-calculator", "horsepower-calculator", "speed-calculator", "percent-calculator"],
  sources: [
    { name: "continuousWave: Propeller calculator (theoretical speed and slip)", url: "https://continuouswave.com/calculators/propCalc.php" },
    { name: "boats.com: Propeller pitch, what you need to know", url: "https://uk.boats.com/how-to/propeller-pitch-need-know/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-18T12:15:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-18",
  updated: "2026-12-18",
  icon: "🚤",
};
export default meta;
