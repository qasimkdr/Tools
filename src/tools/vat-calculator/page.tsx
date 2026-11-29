import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/vat-calculator/Calculator";
import Content from "@/tools/vat-calculator/Content";
import meta from "@/tools/vat-calculator/meta";
import { faq } from "@/tools/vat-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>To <strong>add VAT</strong>, multiply the net price by 1 + the rate: £100 + 20% VAT = <strong>£120</strong>. To <strong>remove VAT</strong>, divide the gross price by 1 + the rate: £120 ÷ 1.2 = £100, so a £100 price including VAT is £83.33 before VAT (£16.67 VAT). Add or remove VAT at any rate, find the rate from two prices, or total several invoice lines, with UK and EU rates built in.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
