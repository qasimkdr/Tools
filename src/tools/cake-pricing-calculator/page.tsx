import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/cake-pricing-calculator/Calculator";
import Content from "@/tools/cake-pricing-calculator/Content";
import meta from "@/tools/cake-pricing-calculator/meta";
import { faq } from "@/tools/cake-pricing-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Price a cake by adding up <strong>materials, overhead and your time</strong>, then adding a profit markup. For example, $30 of ingredients, decorations and a box, 10% overhead and 4 hours at $20 an hour cost $113; with a 30% markup you&apos;d charge <strong>$146.90</strong>, about $9.18 a slice for a 16-serving 8-inch round. Enter your own costs and pan size below.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
