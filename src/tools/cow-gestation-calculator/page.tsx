import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/cow-gestation-calculator/Calculator";
import Content from "@/tools/cow-gestation-calculator/Content";
import meta from "@/tools/cow-gestation-calculator/meta";
import { faq } from "@/tools/cow-gestation-calculator/faq";
import { pageMeta } from "@/lib/seo";
import { BUILD_ISO } from "@/lib/build";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Cows are pregnant for about <strong>283 days</strong> (roughly 9 months and 10 days), from about 281 days for Holsteins to 293 for Brahman. A cow bred on May 1 is due around <strong>February 8</strong> of the next year. Enter a breeding date for the calving date and a care timeline, work back from a target calving date, or plan a whole calving season and herd.</p>}
      calculator={<Calculator buildISO={BUILD_ISO} />}>
      <Content />
    </ToolLayout>
  );
}
