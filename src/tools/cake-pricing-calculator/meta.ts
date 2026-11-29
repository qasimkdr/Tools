import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "cake-pricing-calculator",
  name: "Cake Pricing Calculator",
  title: "Cake Pricing Calculator: Price Per Cake and Per Slice",
  description: "Price a cake from ingredients, decorations, packaging, labor, overhead and delivery, with markup or margin, profit, servings by pan size and price per slice.",
  short: "Cake price from costs, labor and markup, with servings and price per slice.",
  category: "everyday",
  primaryKw: "cake pricing calculator",
  keywords: ["how much to charge for a cake", "cake price calculator", "how to price a cake", "cake cost calculator", "price per slice of cake", "home bakery pricing"],
  related: ["markup-calculator", "discount-calculator", "sourdough-calculator", "percent-calculator", "split-calculator"],
  sources: [
    { name: "Wilton: Cake baking and serving guide (party and wedding serving sizes)", url: "https://wilton.com/baking-inspiration/cake-baking-serving-guide/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-08T15:54:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-08",
  updated: "2026-12-08",
  icon: "🎂",
};
export default meta;
