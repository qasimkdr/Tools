import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/stem-and-leaf-plot-generator/Calculator";
import Content from "@/tools/stem-and-leaf-plot-generator/Content";
import meta from "@/tools/stem-and-leaf-plot-generator/meta";
import { faq } from "@/tools/stem-and-leaf-plot-generator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>A <strong>stem-and-leaf plot</strong> splits each number into a stem (all but the last digit) and a leaf (the last digit), then lists the leaves beside their stems in order. The data 12, 15, 21, 24, 28 becomes <strong>1 | 2 5</strong> and <strong>2 | 1 4 8</strong>, so you can see the shape of the data while keeping every value. Paste your numbers below for the plot, a key and the median, mode and range.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
