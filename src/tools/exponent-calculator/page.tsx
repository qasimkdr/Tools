import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/exponent-calculator/Calculator";
import Content from "@/tools/exponent-calculator/Content";
import meta from "@/tools/exponent-calculator/meta";
import { faq } from "@/tools/exponent-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>An exponent says how many times to multiply a base by itself: <strong>2¹⁰ = 2 × 2 × … × 2 = 1,024</strong>. Negative exponents give reciprocals (2⁻³ = 1/8) and fractional exponents give roots (8^(2/3) = 4). Calculate any power with exact whole-number results, solve for a missing base or exponent, or simplify expressions like x³ · x⁻⁵ ÷ x² to a single positive exponent (1/x⁴).</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
