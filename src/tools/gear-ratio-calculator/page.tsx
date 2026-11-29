import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/gear-ratio-calculator/Calculator";
import Content from "@/tools/gear-ratio-calculator/Content";
import meta from "@/tools/gear-ratio-calculator/meta";
import { faq } from "@/tools/gear-ratio-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>Gear ratio = driven teeth ÷ driver teeth.</strong> A 12-tooth gear driving a 36-tooth gear is 3:1, so the output turns 3 times slower with 3 times the torque. For vehicles, engine RPM = mph × axle ratio × gear ratio × 336 ÷ tire diameter: at 60 mph with 3.73 gears, a 1:1 transmission gear and 28-inch tires the engine turns about <strong>2,687 RPM</strong>. Work out either below.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
