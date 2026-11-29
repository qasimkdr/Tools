import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "blow-in-insulation-calculator",
  name: "Blow-In Insulation Calculator",
  title: "Blow-In Insulation Calculator: Depth, Volume and Bags",
  description: "Work out how many inches of blown-in insulation to add for your target R-value, the volume, and how many bags you need for fiberglass, cellulose or rock wool.",
  short: "Blown-in insulation depth for a target R, volume, bags and cost by material.",
  category: "construction",
  primaryKw: "blow in insulation calculator",
  keywords: ["blown in insulation calculator", "attic insulation calculator", "how many bags of blown in insulation", "cellulose insulation calculator", "r-value calculator attic", "loose fill insulation calculator"],
  related: ["square-footage-calculator", "btu-calculator", "roofing-calculator", "drywall-calculator", "cubic-yard-calculator"],
  sources: [
    { name: "ENERGY STAR: Recommended home insulation R-values", url: "https://www.energystar.gov/saveathome/seal_insulate/identify-problems-you-want-fix/diy-checks-inspections/insulation-r-values" },
    { name: "U.S. Department of Energy: Insulation", url: "https://www.energy.gov/energysaver/insulation" },
    { name: "Oak Ridge National Laboratory: Adding insulation to an existing house", url: "https://web.ornl.gov/sci/buildings/tools/insulation/r-value/existing/" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-20T10:25:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-20",
  updated: "2026-12-20",
  icon: "🏠",
};
export default meta;
