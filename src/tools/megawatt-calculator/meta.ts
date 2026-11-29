import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "megawatt-calculator",
  name: "Megawatt Calculator",
  title: "Megawatt Calculator: Convert MW, kW, hp and MWh",
  description: "Convert megawatts to kilowatts, watts, horsepower and BTU/h, find MW from volts and amps (three-phase), and turn MW into MWh and homes powered.",
  short: "MW to kW, W, hp and BTU/h; MW from volts and amps; MWh and homes powered.",
  category: "science",
  primaryKw: "megawatt calculator",
  keywords: ["mw to kw", "kw to mw", "megawatts to watts", "mw to mwh", "how many homes does 1 mw power", "megawatt to horsepower", "three phase power calculator mw"],
  related: ["watt-hour-calculator", "watts-to-amps-calculator", "horsepower-calculator", "btu-calculator", "ohms-law-calculator", "scientific-notation-calculator"],
  sources: [
    { name: "U.S. EIA: How much electricity does an American home use?", url: "https://www.eia.gov/tools/faqs/faq.php?id=97&t=3" },
    { name: "NIST Special Publication 811: Guide for the Use of the SI, 1991 edition (conversion factors)", url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication811e1991.pdf" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-09T18:39:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-09",
  updated: "2026-12-09",
  icon: "⚡",
};
export default meta;
