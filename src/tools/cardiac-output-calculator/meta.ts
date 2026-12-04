import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "cardiac-output-calculator",
  name: "Cardiac Output Calculator",
  title: "Cardiac Output Calculator: CO, Cardiac Index and Fick",
  description: "Calculate cardiac output from heart rate × stroke volume, EDV and ESV or the Fick method, with cardiac index, BSA, stroke volume index and ejection fraction.",
  short: "Cardiac output, cardiac index, stroke volume and EF from HR, volumes or Fick.",
  category: "health",
  primaryKw: "cardiac output calculator",
  keywords: ["cardiac output formula", "cardiac index calculator", "fick cardiac output calculator", "stroke volume calculator", "how to calculate cardiac output", "ejection fraction calculator", "body surface area calculator"],
  related: ["target-heart-rate-calculator", "blood-pressure-by-age-calculator", "bmr-calculator", "body-fat-calculator"],
  sources: [
    { name: "StatPearls (NCBI Bookshelf): Physiology, Cardiac Output", url: "https://www.ncbi.nlm.nih.gov/books/NBK470455/" },
    { name: "StatPearls: Physiology, Cardiac Index", url: "https://www.statpearls.com/point-of-care/18893" },
    { name: "Mosteller RD. Simplified calculation of body-surface area. N Engl J Med 1987 (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/3657876/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-23T20:30:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-23",
  updated: "2026-12-23",
  icon: "❤️",
};
export default meta;
