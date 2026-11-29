import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/blow-in-insulation-calculator/Calculator";
import Content from "@/tools/blow-in-insulation-calculator/Content";
import meta from "@/tools/blow-in-insulation-calculator/meta";
import { faq } from "@/tools/blow-in-insulation-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Blown-in insulation depth = <strong>R-value to add ÷ R per inch</strong>. Bringing a 1,000 sq ft attic with 3.5 inches of old fiberglass (about R-9) up to R-49 with loose-fill fiberglass at R-2.5 per inch takes about <strong>16.1 inches</strong>, roughly 1,342 cubic feet. Enter your attic, existing insulation and target R-value for the depth, volume and bags from the label&apos;s coverage chart.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
