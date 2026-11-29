import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "gear-ratio-calculator",
  name: "Gear Ratio Calculator",
  title: "Gear Ratio Calculator: Teeth, RPM, Speed and Axle Ratio",
  description: "Find a gear ratio from tooth counts (including compound trains), output speed and torque, or engine RPM, road speed or axle ratio from gear, axle and tire size.",
  short: "Gear ratio from teeth, output RPM/torque, and engine RPM vs speed by gear and tire.",
  category: "science",
  primaryKw: "gear ratio calculator",
  keywords: ["tremec gear ratio calculator", "gear ratio speed calculator", "rpm calculator gear ratio tire size", "axle ratio calculator", "final drive ratio calculator", "compound gear ratio"],
  related: ["tire-size-calculator", "horsepower-calculator", "nm-to-ft-lb", "quarter-mile-calculator", "ratio-calculator"],
  sources: [
    { name: "Engineers Edge: Transmission gear ratio equation and calculator", url: "https://www.engineersedge.com/mechanics_machines/transmission-gear-ratio-calculator.htm" },
    { name: "TREMEC: Gear ratio calculator", url: "https://tremec.com/calculadora.php" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-15T10:46:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-15",
  updated: "2026-12-15",
  icon: "⚙️",
};
export default meta;
