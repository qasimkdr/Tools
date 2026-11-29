import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "cow-gestation-calculator",
  name: "Cow Gestation Calculator",
  title: "Cow Gestation Calculator: Calving Date by Breed",
  description: "Find a cow's calving date from the breeding date (283 days or by breed), when to breed for a target date, the calving season from bull dates, and a herd list.",
  short: "Calving date (283 days or by breed), breeding date, calving season and herd list.",
  category: "everyday",
  primaryKw: "cattle gestation calculator",
  keywords: ["cow gestation calculator", "calving date calculator", "cow pregnancy calculator", "how long are cows pregnant", "heifer due date calculator", "cattle gestation period"],
  related: ["goat-gestation-calculator", "horse-gestation-calculator", "sheep-gestation-calculator", "days-from-today", "date-difference-calculator"],
  sources: [
    { name: "National Beef Wire: Calving interval and gestation length (breed table)", url: "https://www.nationalbeefwire.com/calving-interval-and-gestation-length" },
    { name: "Western Livestock Journal: Calculating calving interval and gestation length", url: "https://www.wlj.net/calculating-calving-interval-and-gestation-length/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-11T20:08:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-11",
  updated: "2026-12-11",
  icon: "🐄",
};
export default meta;
