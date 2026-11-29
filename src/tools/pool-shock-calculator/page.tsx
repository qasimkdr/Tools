import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/pool-shock-calculator/Calculator";
import Content from "@/tools/pool-shock-calculator/Content";
import meta from "@/tools/pool-shock-calculator/meta";
import { faq } from "@/tools/pool-shock-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>To raise free chlorine by <strong>1 ppm in 10,000 gallons</strong> you need about <strong>2 oz of 65% cal-hypo</strong> or about 10 fl oz of 12.5% liquid chlorine. Shocking a 15,000-gallon pool from 1 to 10 ppm therefore takes about 1.73 lb of cal-hypo or 1.08 gallons of liquid chlorine. Enter your pool, test readings and product for the exact dose, including breakpoint and CDC hyperchlorination levels.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
