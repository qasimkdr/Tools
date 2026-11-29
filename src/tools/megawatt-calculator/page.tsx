import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/megawatt-calculator/Calculator";
import Content from "@/tools/megawatt-calculator/Content";
import meta from "@/tools/megawatt-calculator/meta";
import { faq } from "@/tools/megawatt-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>One <strong>megawatt (MW) equals 1,000 kilowatts or 1,000,000 watts</strong>, about 1,341 horsepower. Running for an hour, 1 MW produces 1 megawatt-hour (MWh) of energy. Convert any power unit to and from megawatts, work out MW from voltage and current, or turn a plant&apos;s size into yearly MWh and the number of average U.S. homes it could supply.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
