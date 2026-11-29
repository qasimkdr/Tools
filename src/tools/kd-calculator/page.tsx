import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/kd-calculator/Calculator";
import Content from "@/tools/kd-calculator/Content";
import meta from "@/tools/kd-calculator/meta";
import { faq } from "@/tools/kd-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>K/D ratio = kills ÷ deaths.</strong> 40 kills and 20 deaths is a K/D of <strong>2.00</strong>, and with 10 assists your KDA, (kills + assists) ÷ deaths, is 2.50. Enter your stats to get your K/D, KDA, per-match averages and win rate, and find out how many kills or matches you need to reach a target K/D.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
