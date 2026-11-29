import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "ops-calculator",
  name: "OPS Calculator",
  title: "OPS Calculator: On-Base Plus Slugging, OBP, SLG and OPS+",
  description: "Calculate a hitter's OPS from at-bats, hits, extra-base hits, walks, HBP and sac flies, with OBP, SLG, batting average, total bases, OPS+ and a rating scale.",
  short: "OPS with OBP, SLG, AVG, total bases, ISO, OPS+ and Bill James's rating scale.",
  category: "education",
  primaryKw: "ops calculator",
  keywords: ["on base plus slugging calculator", "how to calculate ops", "obp calculator", "slugging percentage calculator", "ops+ calculator", "batting average calculator"],
  related: ["earned-run-average-calculator", "average-calculator", "percent-calculator", "bowling-score-calculator"],
  sources: [
    { name: "Baseball-Reference: On-base plus slugging (OPS) glossary", url: "https://www.baseball-reference.com/glossary/on-base-plus-slugging/" },
    { name: "MLB: On-base plus slugging plus (OPS+)", url: "https://www.mlb.com/glossary/advanced-stats/on-base-plus-slugging-plus" },
    { name: "Wikipedia: On-base plus slugging (Bill James scale)", url: "https://en.wikipedia.org/wiki/On-base_plus_slugging" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-16T20:02:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-16",
  updated: "2026-12-16",
  icon: "⚾",
};
export default meta;
