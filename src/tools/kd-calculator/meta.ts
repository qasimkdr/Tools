import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "kd-calculator",
  name: "K/D Ratio Calculator",
  title: "K/D Calculator: Kill/Death Ratio, KDA and Target K/D",
  description: "Calculate your K/D ratio and KDA from kills, deaths and assists, plus kills per match, win rate and how many kills or matches you need to reach a target K/D.",
  short: "K/D ratio, KDA, per-match stats and kills or matches needed for a target K/D.",
  category: "everyday",
  primaryKw: "kd calculator",
  keywords: ["kd ratio calculator", "kill death ratio calculator", "kda calculator", "how to calculate kd", "kd needed calculator", "win loss ratio"],
  related: ["ratio-calculator", "percent-calculator", "average-calculator", "random-number-generator"],
  sources: [
    { name: "Computer Hope: What is KDA?", url: "https://www.computerhope.com/jargon/k/kda.htm" },
    { name: "Giant Bomb: Kill to death ratio", url: "https://giantbomb.com/wiki/Concepts/Kill_to_Death_Ratio" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-11T20:08:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-11",
  updated: "2026-12-11",
  icon: "🎮",
};
export default meta;
