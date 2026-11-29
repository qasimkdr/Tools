import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/basis-calculator/Calculator";
import Content from "@/tools/basis-calculator/Content";
import meta from "@/tools/basis-calculator/meta";
import { faq } from "@/tools/basis-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>Cost basis</strong> is what you paid for an investment, including fees: shares × price + commissions. Buying 100 shares at $20 ($5 fee), 50 at $30 ($5) and 50 at $25 gives a total basis of <strong>$4,760</strong>, an average of $23.80 a share. Sell 120 shares at $35 and, using FIFO (the IRS default), your basis is $2,607 and your gain <strong>$1,588</strong>. Enter your own purchases, splits and sale below and compare methods.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
