import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "acres-per-hour-calculator",
  name: "Acres Per Hour Calculator",
  title: "Acres Per Hour Calculator: Field Capacity and Mowing Time",
  description: "Calculate acres per hour from working width, speed and field efficiency, plus hectares per hour, time and cost to finish a field, and the speed you need.",
  short: "Field capacity in acres or hectares per hour, job time, cost and speed needed.",
  category: "construction",
  primaryKw: "acres per hour calculator",
  keywords: ["field capacity calculator", "acres per hour mowing", "how many acres per hour", "hectares per hour calculator", "bush hog acres per hour", "sprayer acres per hour", "field efficiency"],
  related: ["square-footage-calculator", "area-calculator", "productivity-calculator", "hours-calculator"],
  sources: [
    { name: "Iowa State University Extension: Estimating the field capacity of farm machines", url: "https://www.extension.iastate.edu/agdm/crops/pdf/a3-24.pdf" },
    { name: "Penn State ABE 885: Field efficiency and capacity (ASABE D497 values)", url: "https://www.dept.psu.edu/agsciences/agsci/elearning/0course-samples/abe_885_sample/Ln_5/L5_6.htm" },
    { name: "Mississippi State Extension: Farm machinery cost calculations", url: "https://extension.msstate.edu/sites/default/files/publications/P3543_web.pdf" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-10T18:28:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-10",
  updated: "2026-12-10",
  icon: "🚜",
};
export default meta;
