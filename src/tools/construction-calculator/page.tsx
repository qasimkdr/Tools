import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/construction-calculator/Calculator";
import Content from "@/tools/construction-calculator/Content";
import meta from "@/tools/construction-calculator/meta";
import { faq } from "@/tools/construction-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A construction calculator does math in <strong>feet, inches and fractions</strong> without converting by hand: 10&apos; 6 1/2&quot; + 3&apos; 4 3/4&quot; = <strong>13&apos; 11 1/4&quot;</strong>, and 12&apos; × 14&apos; = 168 sq ft. Type measurements in feet-inches, decimals or metric to add, subtract, multiply and divide, get area and volume, convert to decimal feet and meters, or solve a right triangle from rise and run.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
