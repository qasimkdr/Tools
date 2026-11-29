import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/pension-calculator/Calculator";
import Content from "@/tools/pension-calculator/Content";
import meta from "@/tools/pension-calculator/meta";
import { faq } from "@/tools/pension-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Most defined-benefit pensions use <strong>years of service × multiplier × final average salary</strong>. Thirty years at 2% on a $75,000 final average salary is <strong>$45,000 a year</strong> ($3,750 a month), replacing 60% of pay. Enter your plan&apos;s numbers to estimate your pension, how cost-of-living raises add up, what it&apos;s worth today and how it compares with a lump-sum offer.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
