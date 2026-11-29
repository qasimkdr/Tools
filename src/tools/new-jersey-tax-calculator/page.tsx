import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/new-jersey-tax-calculator/Calculator";
import Content from "@/tools/new-jersey-tax-calculator/Content";
import meta from "@/tools/new-jersey-tax-calculator/meta";
import { faq } from "@/tools/new-jersey-tax-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>New Jersey taxes income at <strong>1.4% to 10.75%</strong> in graduated brackets. A single filer with $75,000 of NJ gross income subtracts the $1,000 personal exemption and owes about <strong>$2,596</strong> in state income tax, an effective rate of 3.46%. Enter your filing status, exemptions and property taxes or rent to see your NJ tax by bracket, plus federal tax, FICA and take-home pay.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
