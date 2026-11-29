import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "speed-calculator",
  name: "Speed Calculator",
  title: "Speed Calculator: Speed, Distance and Time (mph, km/h)",
  description: "Solve for speed, distance or time in mph, km/h, m/s or knots, get pace per mile or km and arrival time, and find true average speed over several legs.",
  short: "Speed, distance or time with any units, pace, arrival time and multi-leg average.",
  category: "science",
  primaryKw: "speed calculator",
  keywords: ["how to calculate speed", "speed distance time calculator", "time distance speed converter", "convert speed and distance to time", "mph calculator", "average speed calculator", "pace calculator"],
  related: ["steps-to-miles-calculator", "quarter-mile-calculator", "hours-calculator", "density-altitude-calculator"],
  sources: [
    { name: "The Open University (OpenLearn): Speed, distance and time", url: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=90266&section=3.3" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-13T18:07:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-13",
  updated: "2026-12-13",
  icon: "🏎️",
};
export default meta;
