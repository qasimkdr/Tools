import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/octagon-calculator/Calculator";
import Content from "@/tools/octagon-calculator/Content";
import meta from "@/tools/octagon-calculator/meta";
import { faq } from "@/tools/octagon-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>The area of a regular octagon is <strong>A = 2(1 + √2) × a² ≈ 4.828 × a²</strong>, where a is the side length. An octagon with 5-inch sides has an area of <strong>120.71 in²</strong>, a perimeter of 40 in and is 12.07 in across the flats. Enter any one measurement (side, area, perimeter, apothem, radius or width) to get all the others, plus the angles and cuts for building one.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
