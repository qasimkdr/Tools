import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/pond-calculator/Calculator";
import Content from "@/tools/pond-calculator/Content";
import meta from "@/tools/pond-calculator/meta";
import { faq } from "@/tools/pond-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A rectangular pond holds <strong>length × width × depth × 7.48 gallons</strong> (feet). A 10 × 8 ft pond, 3 ft deep, holds about <strong>1,795 gallons</strong>, and needs a liner of length + 2 × depth + 2 × overlap: with 2 ft of overlap, <strong>20 × 18 ft</strong>. Enter your pond&apos;s shape and size for the volume, liner and pump flow in feet or meters.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
