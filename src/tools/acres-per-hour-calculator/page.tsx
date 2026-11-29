import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/acres-per-hour-calculator/Calculator";
import Content from "@/tools/acres-per-hour-calculator/Content";
import meta from "@/tools/acres-per-hour-calculator/meta";
import { faq } from "@/tools/acres-per-hour-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>Acres per hour = speed (mph) × working width (ft) × field efficiency ÷ 8.25.</strong> A 15-ft rotary cutter at 5 mph and 80% efficiency covers 5 × 15 × 0.8 ÷ 8.25 = <strong>7.27 acres per hour</strong>, so a 40-acre field takes about 5 hours 30 minutes. Enter your implement, speed and efficiency below, in acres or hectares, to get job time, cost and the speed you need.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
