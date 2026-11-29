import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/probability-calculator/Calculator";
import Content from "@/tools/probability-calculator/Content";
import meta from "@/tools/probability-calculator/meta";
import { faq } from "@/tools/probability-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>For two independent events, <strong>P(A and B) = P(A) × P(B)</strong> and <strong>P(A or B) = P(A) + P(B) − P(A and B)</strong>. With P(A) = 0.5 and P(B) = 0.4, both happen 20% of the time and at least one happens 70% of the time. The chance of rolling at least one six in four rolls is 1 − (5/6)⁴ = <strong>51.8%</strong>. Calculate two-event, repeated-try and single-event probabilities below.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
