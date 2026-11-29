import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/odds-risk-calculator/Calculator";
import Content from "@/tools/odds-risk-calculator/Content";
import meta from "@/tools/odds-risk-calculator/meta";
import { faq } from "@/tools/odds-risk-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>From a 2 × 2 table, the <strong>odds ratio = (a × d) ÷ (b × c)</strong> and the <strong>relative risk = [a ÷ (a + b)] ÷ [c ÷ (c + d)]</strong>. If 20 of 100 exposed people and 10 of 100 unexposed people have the outcome, OR = 2.25 and RR = 2.0: the exposed group&apos;s risk is twice as high (95% CI for RR 0.99 to 4.05). Enter your counts for both measures with confidence intervals, risk difference and NNT.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
