import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/draw-length-calculator/Calculator";
import Content from "@/tools/draw-length-calculator/Content";
import meta from "@/tools/draw-length-calculator/meta";
import { faq } from "@/tools/draw-length-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Your draw length is about <strong>your wingspan ÷ 2.5</strong>. Measure from middle fingertip to middle fingertip with your arms straight out: a 70-inch wingspan gives a <strong>28-inch draw length</strong>, so a compound bow set to 28&Prime; with arrows around 29&Prime; is a good starting point. Enter your wingspan, height or a measurement at full draw, in inches or centimeters.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
