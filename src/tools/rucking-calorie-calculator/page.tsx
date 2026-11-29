import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/rucking-calorie-calculator/Calculator";
import Content from "@/tools/rucking-calorie-calculator/Content";
import meta from "@/tools/rucking-calorie-calculator/meta";
import { faq } from "@/tools/rucking-calorie-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A 180-lb person rucking with a <strong>30-lb pack at 3 mph on flat pavement burns about 330 calories an hour</strong>, roughly 12% more than the same walk without the pack. This calculator uses the Pandolf load-carriage equation, built from U.S. Army research, so it accounts for your body weight, pack weight, speed, uphill grade and terrain.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
