import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/numerical-expression-calculator/Calculator";
import Content from "@/tools/numerical-expression-calculator/Content";
import meta from "@/tools/numerical-expression-calculator/meta";
import { faq } from "@/tools/numerical-expression-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A numerical expression is evaluated in <strong>order of operations</strong>: brackets first, then exponents, then multiplication and division from left to right, then addition and subtraction from left to right (PEMDAS or BODMAS). So 3 + 4 × (2 − 5)² = 3 + 4 × 9 = 3 + 36 = <strong>39</strong>. Type any expression below to see every step, with exact fractions and decimals.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
