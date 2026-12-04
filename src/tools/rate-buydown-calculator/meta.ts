import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "rate-buydown-calculator",
  name: "Rate Buydown Calculator",
  title: "Rate Buydown Calculator: 2-1, 3-2-1 and Points Break-Even",
  description: "Find the cost of a 2-1, 3-2-1, 1-1 or 1-0 temporary mortgage buydown and the year-by-year payments, or the break-even point for discount points.",
  short: "Temporary buydown cost and payments, or the break-even for mortgage points.",
  category: "finance",
  primaryKw: "rate buydown calculator",
  keywords: ["buydown calculator", "2-1 buydown calculator", "3-2-1 buydown", "temporary buydown calculator", "mortgage points calculator", "discount points break even", "seller paid buydown"],
  related: ["mortgage-calculator", "payment-calculator", "interest-rate-calculator", "apr-calculator", "seller-financing-calculator", "basis-point-calculator"],
  sources: [
    { name: "Fannie Mae Selling Guide B2-1.4-04: Temporary interest rate buydowns", url: "https://selling-guide.fanniemae.com/sel/b2-1.4-04/temporary-interest-rate-buydowns" },
    { name: "CFPB: What are discount points?", url: "https://www.consumerfinance.gov/ask-cfpb/what-are-discount-points-en-136/" },
    { name: "IRS Topic 504: Home mortgage points", url: "https://www.irs.gov/taxtopics/tc504" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-22T13:56:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-22",
  updated: "2026-12-22",
  icon: "🏠",
};
export default meta;
