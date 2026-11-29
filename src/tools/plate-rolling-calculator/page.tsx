import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/plate-rolling-calculator/Calculator";
import Content from "@/tools/plate-rolling-calculator/Content";
import meta from "@/tools/plate-rolling-calculator/meta";
import { faq } from "@/tools/plate-rolling-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>The flat length of plate needed to roll a cylinder is measured on its centerline: <strong>blank length = π × (inside diameter + thickness)</strong>, or π × (outside diameter − thickness). A 1,000 mm ID cylinder from 10 mm plate needs π × 1,010 = <strong>3,173 mm</strong>. Enter your diameter, thickness and arc angle for the cut length, plate weight and number of plates, or work back from a plate length to the diameter.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
