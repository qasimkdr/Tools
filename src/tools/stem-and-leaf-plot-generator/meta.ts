import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "stem-and-leaf-plot-generator",
  name: "Stem and Leaf Plot Generator",
  title: "Stem and Leaf Plot Generator: Split, Back-to-Back, Decimals",
  description: "Make a stem-and-leaf plot from your data with an automatic or custom leaf unit, split stems, back-to-back plots, negatives and decimals, plus median and mode.",
  short: "Stem-and-leaf plots with split stems, back-to-back data, decimals and summary stats.",
  category: "math",
  primaryKw: "stem and leaf plot generator",
  keywords: ["stem and leaf plot calculator", "stem and leaf display", "back to back stem and leaf plot", "split stem and leaf plot", "stem and leaf plot with decimals", "how to make a stem and leaf plot"],
  related: ["five-number-summary-calculator", "standard-deviation-calculator", "average-calculator", "weighted-mean-calculator", "confidence-interval-calculator"],
  sources: [
    { name: "Penn State STAT 414, 13.2: Stem-and-leaf plots", url: "https://online.stat.psu.edu/stat414/book/export/html/739" },
    { name: "Wikipedia: Stem-and-leaf display", url: "https://en.wikipedia.org/wiki/Stemplot" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-15T10:46:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-15",
  updated: "2026-12-15",
  icon: "🌿",
};
export default meta;
