import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/rate-buydown-calculator/Calculator";
import Content from "@/tools/rate-buydown-calculator/Content";
import meta from "@/tools/rate-buydown-calculator/meta";
import { faq } from "@/tools/rate-buydown-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A temporary buydown costs the <strong>sum of the payment savings</strong> it funds. On a $400,000, 30-year loan at 7%, a <strong>2-1 buydown</strong> drops the payment from $2,661.21 to $2,147.29 in year 1 (5%) and $2,398.20 in year 2 (6%), so it costs about <strong>$9,323</strong>. Enter your loan to compare 3-2-1, 2-1, 1-1 and 1-0 buydowns, or see when discount points break even.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
