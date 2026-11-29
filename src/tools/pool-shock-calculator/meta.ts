import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "pool-shock-calculator",
  name: "Pool Shock Calculator",
  title: "Pool Shock Calculator: How Much Shock to Add",
  description: "Work out how much pool shock to add for your pool size: cal-hypo, dichlor, liquid chlorine or bleach, to a target level, breakpoint or CDC hyperchlorination.",
  short: "Shock dose by product and pool size: target ppm, breakpoint or CDC levels.",
  category: "construction",
  primaryKw: "pool shock calculator",
  keywords: ["how much shock to add to pool", "pool chlorine calculator", "breakpoint chlorination calculator", "liquid chlorine calculator", "cal hypo dosage", "shock pool gallons"],
  related: ["pool-salt-calculator", "volume-calculator", "cubic-yard-calculator", "molarity-calculator"],
  sources: [
    { name: "CDC: Fecal incident response recommendations for aquatic staff", url: "https://www.cdc.gov/healthy-swimming/media/pdfs/fecal-incident-response-guidelines.pdf" },
    { name: "CDC MMWR: 2016 Model Aquatic Health Code and revised hyperchlorination recommendations", url: "https://www.cdc.gov/mmwr/volumes/65/wr/mm6528a4.htm" },
    { name: "Illinois Department of Public Health: Procedure for hyperchlorination in public swimming facilities", url: "https://www.idph.state.il.us/envhealth/factsheets/Hyperchlorination.htm" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-10T18:28:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-10",
  updated: "2026-12-10",
  icon: "🏊",
};
export default meta;
