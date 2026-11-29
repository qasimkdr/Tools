import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/bra-size-calculator/Calculator";
import Content from "@/tools/bra-size-calculator/Content";
import meta from "@/tools/bra-size-calculator/meta";
import { faq } from "@/tools/bra-size-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Your <strong>band size</strong> is your underbust measurement rounded to the nearest even inch, and your <strong>cup size</strong> is the difference between your bust and band: each inch is one cup letter (1 in = A, 2 = B, 3 = C, 4 = D). A 32-inch underbust and 36-inch bust is a <strong>32D</strong> (UK 32D, EU 70D). Enter your two measurements for US, UK and EU sizes and your sister sizes.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
