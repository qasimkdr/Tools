import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/prop-slip-calculator/Calculator";
import Content from "@/tools/prop-slip-calculator/Content";
import meta from "@/tools/prop-slip-calculator/meta";
import { faq } from "@/tools/prop-slip-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>Prop slip</strong> is how much slower your boat goes than the propeller&apos;s pitch would carry it with no slip. Theoretical speed (mph) = pitch × RPM ÷ (gear ratio × 1,056). A 24-inch pitch prop at 6,000 RPM through a 2:1 gearcase should do 68.2 mph; if your GPS shows 60 mph, slip is <strong>12%</strong>. Work out slip, expected speed or the pitch you need below.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
