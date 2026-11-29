import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/matrix-calculator/Calculator";
import Content from "@/tools/matrix-calculator/Content";
import meta from "@/tools/matrix-calculator/meta";
import { faq } from "@/tools/matrix-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>To <strong>multiply matrices</strong>, take the dot product of each row of A with each column of B: entry c<sub>ij</sub> = row i of A · column j of B. It only works when A has as many columns as B has rows. For A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]], AB = <strong>[[19, 22], [43, 50]]</strong>, since 1·5 + 2·7 = 19. Enter matrices up to 8 × 8 to see every step, or add, subtract, scale, transpose and take powers.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
