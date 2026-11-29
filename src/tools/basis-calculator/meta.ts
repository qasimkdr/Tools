import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "basis-calculator",
  name: "Cost Basis Calculator",
  title: "Cost Basis Calculator: Stocks, FIFO, Average Cost, Gains",
  description: "Find the cost basis of stock or fund buys with fees, splits and reinvested dividends, and the gain or loss on a sale by FIFO, LIFO, highest cost or average.",
  short: "Cost basis and average cost per share, and gain or loss by FIFO, LIFO or average.",
  category: "finance",
  primaryKw: "basis calculator",
  keywords: ["cost basis calculator", "stock cost basis calculator", "average cost basis calculator", "capital gains basis", "fifo cost basis", "adjusted cost basis", "how to calculate cost basis"],
  related: ["income-tax-calculator", "modified-adjusted-gross-income-calculator", "401k-calculator", "basis-point-calculator", "percent-calculator"],
  sources: [
    { name: "IRS Publication 550: Investment income and expenses (basis of investment property)", url: "https://www.irs.gov/publications/p550" },
    { name: "IRS Topic no. 703: Basis of assets", url: "https://www.irs.gov/taxtopics/tc703" },
    { name: "Vanguard: Cost basis and taxes", url: "https://investor.vanguard.com/investor-resources-education/article/cost-basis-and-taxes" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-14T17:50:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-14",
  updated: "2026-12-14",
  icon: "📈",
};
export default meta;
