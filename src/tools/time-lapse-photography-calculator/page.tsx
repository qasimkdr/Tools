import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/time-lapse-photography-calculator/Calculator";
import Content from "@/tools/time-lapse-photography-calculator/Content";
import meta from "@/tools/time-lapse-photography-calculator/meta";
import { faq } from "@/tools/time-lapse-photography-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A time-lapse needs <strong>clip length × frame rate</strong> photos, taken at an interval of <strong>event duration ÷ photos</strong>. For a 45-second clip at 24 fps you need 1,080 photos; spreading them over a 4-hour event means one shot every <strong>13.33 seconds</strong>. Calculate the interval, clip length or shooting time, plus photo count, speed-up and memory card space.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
