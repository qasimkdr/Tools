import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "rc-filter-calculator",
  name: "RC Filter Calculator",
  title: "RC Filter Calculator: Cutoff Frequency, R or C, Bode Plot",
  description: "Find the cutoff frequency of an RC low-pass or high-pass filter, or the R or C for a target cutoff, with time constant, gain, phase and a Bode plot.",
  short: "RC low/high-pass cutoff, R or C for a target, time constant, gain, phase, Bode plot.",
  category: "science",
  primaryKw: "rc filter calculator",
  keywords: ["rc low pass filter calculator", "rc high pass filter calculator", "cutoff frequency calculator", "rc time constant calculator", "1/(2πrc)", "bode plot rc filter"],
  related: ["ohms-law-calculator", "watts-to-amps-calculator", "wire-size-calculator", "scientific-notation-calculator"],
  sources: [
    { name: "DigiKey: Low-pass and high-pass filter calculator", url: "https://www.digikey.com/en/resources/conversion-calculators/conversion-calculator-low-pass-and-high-pass-filter" },
    { name: "RS Components: Low-pass / high-pass filter calculator", url: "https://uk.rs-online.com/web/content/discovery/tools-and-calculators/low-pass-high-pass-filter-calculator" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-18T12:15:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-18",
  updated: "2026-12-18",
  icon: "〰️",
};
export default meta;
