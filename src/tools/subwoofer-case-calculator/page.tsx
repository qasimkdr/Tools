import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/subwoofer-case-calculator/Calculator";
import Content from "@/tools/subwoofer-case-calculator/Content";
import meta from "@/tools/subwoofer-case-calculator/meta";
import { faq } from "@/tools/subwoofer-case-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A subwoofer box&apos;s <strong>net volume</strong> is its inside volume (outside dimensions minus two board thicknesses each way) minus the sub&apos;s displacement, bracing and port. A 32 × 15 × 15 in box in 3/4-inch MDF has 3.22 ft³ inside; with a 0.1 ft³ sub and a 4-inch round port tuned to 34 Hz, the port is about <strong>6.5 in long</strong> and the net volume is 3.07 ft³. Enter your box, port and tuning below, or size a box from your sub&apos;s Thiele/Small specs.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
