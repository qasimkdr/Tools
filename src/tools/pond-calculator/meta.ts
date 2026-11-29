import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "pond-calculator",
  name: "Pond Calculator",
  title: "Pond Calculator: Volume in Gallons, Liner Size and Pump",
  description: "Find your pond's volume in gallons or liters, the liner size you need with edge overlap, and the pump flow for your turnover, for rectangle, round or oval.",
  short: "Pond gallons or liters, liner size with overlap, and pump flow (rectangle, round, oval).",
  category: "construction",
  primaryKw: "pond calculator",
  keywords: ["pond liner calculator", "pond volume calculator", "pond gallons calculator", "how big a pond liner do i need", "pond pump size calculator", "koi pond calculator"],
  related: ["pool-salt-calculator", "volume-calculator", "cubic-yard-calculator", "gravel-and-stone-calculator", "sand-calculator"],
  sources: [
    { name: "Aquascape: Liner size required for a pond", url: "https://support.aquascapeinc.com/hc/en-us/articles/48506883591444-Liner-Size-required-for-a-pond" },
    { name: "The Pond Guy: Pond liner calculator guide", url: "https://thepondguy.com/learning-center/pond-liner-calculator-guide" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-20T10:25:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-20",
  updated: "2026-12-20",
  icon: "🐟",
};
export default meta;
