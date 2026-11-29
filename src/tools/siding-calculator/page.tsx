import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/siding-calculator/Calculator";
import Content from "@/tools/siding-calculator/Content";
import meta from "@/tools/siding-calculator/meta";
import { faq } from "@/tools/siding-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Siding is sold by the <strong>square (100 sq ft)</strong>. Add up wall areas (width × height) and gable triangles (width × peak ÷ 2), subtract windows and doors, then add waste. A 40 × 30 ft house with 9 ft walls, two 8 ft gables, 8 windows and 2 doors has 1,364 sq ft to cover; with 10% waste that&apos;s 1,500.4 sq ft, so order <strong>16 squares</strong> (always round up). Enter your walls and openings below.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
