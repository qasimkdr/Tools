import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "rucking-calorie-calculator",
  name: "Rucking Calorie Calculator",
  title: "Rucking Calorie Calculator: Calories Burned With a Pack",
  description: "Estimate calories burned rucking from body weight, pack weight, speed, grade and terrain with the Pandolf equation, plus the extra burn your pack adds.",
  short: "Calories burned rucking by pack weight, speed, incline and terrain (Pandolf).",
  category: "health",
  primaryKw: "rucking calorie calculator",
  keywords: ["rucking calories burned", "calories burned walking with weighted vest", "ruck march calorie calculator", "pandolf equation calculator", "calories burned hiking with backpack", "weighted vest calorie calculator"],
  related: ["steps-to-miles-calculator", "bmr-calculator", "target-heart-rate-calculator", "macro-calculator", "army-fitness-test-aft-calculator", "weight-loss-percentage-calculator"],
  sources: [
    { name: "Wikipedia: Pandolf equation (Pandolf, Givoni & Goldman 1977, J Appl Physiol 43:577–581)", url: "https://en.wikipedia.org/wiki/Pandolf_equation" },
    { name: "Military Medicine (2018): predicting metabolic demands of walking over complex terrain", url: "https://academic.oup.com/milmed/article/183/9-10/e357/5025891" },
    { name: "Terrain coefficients for predicting energy costs of walking over snow (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/30487109/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-08T15:54:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-08",
  updated: "2026-12-08",
  icon: "🎒",
};
export default meta;
