import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/mileage-calculator/Calculator";
import Content from "@/tools/mileage-calculator/Content";
import meta from "@/tools/mileage-calculator/meta";
import { faq } from "@/tools/mileage-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Mileage reimbursement = <strong>miles driven × the rate per mile</strong>. The IRS business rate for 2026 is <strong>72.5¢</strong> for January–June and <strong>76¢</strong> from July 1, so 10 round trips of 25 miles (500 miles) in the second half of 2026 come to <strong>$380.00</strong>. Enter your miles, purpose and dates for business, medical, charity or a custom employer rate.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
