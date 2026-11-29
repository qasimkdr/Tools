import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/ops-calculator/Calculator";
import Content from "@/tools/ops-calculator/Content";
import meta from "@/tools/ops-calculator/meta";
import { faq } from "@/tools/ops-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>OPS = on-base percentage + slugging percentage.</strong> A hitter with 150 hits (30 doubles, 5 triples, 25 homers) in 500 at-bats, 60 walks, 5 HBP and 5 sac flies has an OBP of .377 and SLG of .530, so an OPS of <strong>.907</strong>, "Great" on Bill James&apos;s scale. Enter a stat line below for OPS, OBP, SLG, batting average, total bases and OPS+.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
