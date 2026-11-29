import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/speed-calculator/Calculator";
import Content from "@/tools/speed-calculator/Content";
import meta from "@/tools/speed-calculator/meta";
import { faq } from "@/tools/speed-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>Speed = distance ÷ time</strong>, distance = speed × time and time = distance ÷ speed. Driving 300 km in 5 hours is 300 ÷ 5 = <strong>60 km/h</strong> (37.3 mph). Enter any two values in the units you like to get the third, plus pace per km or mile, arrival time from a start time, and the true average speed across several legs of a trip.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
