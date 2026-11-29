import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/roth-ira-calculator/Calculator";
import Content from "@/tools/roth-ira-calculator/Content";
import meta from "@/tools/roth-ira-calculator/meta";
import { faq } from "@/tools/roth-ira-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>For 2026 you can put up to <strong>$7,500</strong> in a Roth IRA ($8,600 if you&apos;re 50 or older), as long as your modified AGI is under $153,000 (single) or $242,000 (married filing jointly); above that the limit shrinks to zero at $168,000 and $252,000. Investing $7,500 a year from 30 to 65 at a 7% return grows to about <strong>$1.11 million</strong>, tax-free in retirement. Check your own limit and growth below.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
