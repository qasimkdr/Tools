import type { ToolMeta } from "../types";

const meta: ToolMeta = {
  slug: "vat-calculator",
  name: "VAT Calculator",
  title: "VAT Calculator: Add or Remove VAT at Any Rate",
  description: "Add VAT to a net price or remove it from a gross price at 20% or any rate, find the rate from two prices, total an invoice, with UK and EU VAT rates.",
  short: "Add or remove VAT, find the rate, and total invoice items, with UK and EU rates.",
  category: "finance",
  primaryKw: "vat calculator",
  keywords: ["add vat calculator", "remove vat calculator", "reverse vat calculator", "vat 20 percent calculator", "how to calculate vat", "price excluding vat", "uk vat calculator"],
  related: ["percent-calculator", "discount-calculator", "markup-calculator", "income-tax-calculator", "tip-calculator"],
  sources: [
    { name: "GOV.UK: Rates of VAT on different goods and services", url: "https://www.gov.uk/guidance/rates-of-vat-on-different-goods-and-services" },
    { name: "GOV.UK: VAT rates (standard 20%, reduced 5%, zero 0%)", url: "https://www.gov.uk/vat-rates" },
  ], // hidden until this time (scripts/publish-scheduled.mjs)
  publishAt: "2026-12-13T18:07:00+05:00", // hidden until this time (scripts/publish-scheduled.mjs)
  published: "2026-12-13",
  updated: "2026-12-13",
  icon: "💷",
};
export default meta;
