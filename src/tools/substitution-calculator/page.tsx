import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/substitution-calculator/Calculator";
import Content from "@/tools/substitution-calculator/Content";
import meta from "@/tools/substitution-calculator/meta";
import { faq } from "@/tools/substitution-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>To solve a system by <strong>substitution</strong>, solve one equation for one variable, put that expression into the other equation, solve the single-variable equation, then substitute back. For 2x + 3y = 12 and x − y = 1: x = y + 1, so 2(y + 1) + 3y = 12, giving <strong>y = 2 and x = 3</strong>. Type your own equations below for every step with exact fractions.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
