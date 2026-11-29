import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/rim-offset-calculator/Calculator";
import Content from "@/tools/rim-offset-calculator/Content";
import meta from "@/tools/rim-offset-calculator/meta";
import { faq } from "@/tools/rim-offset-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Wheel offset (ET) is the distance in mm from the hub mounting face to the wheel&apos;s centerline; lower offset pushes the wheel out. Going from an 8-inch ET35 wheel to a 9-inch ET20 moves the outer lip <strong>27.7 mm further out</strong> (more poke) while the inner lip moves 2.3 mm away from the suspension. Compare wheels and spacers below, or convert offset to backspacing: an 8-inch ET0 wheel has <strong>4.5 in</strong> of backspacing.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
