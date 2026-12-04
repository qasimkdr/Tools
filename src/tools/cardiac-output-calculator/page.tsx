import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/cardiac-output-calculator/Calculator";
import Content from "@/tools/cardiac-output-calculator/Content";
import meta from "@/tools/cardiac-output-calculator/meta";
import { faq } from "@/tools/cardiac-output-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Cardiac output = <strong>heart rate × stroke volume</strong>. At 72 beats a minute and 70 mL per beat, the heart pumps 5,040 mL, or <strong>5.04 L/min</strong>, inside the usual resting range of 4–8 L/min. Divided by a body surface area of 1.91 m², that&apos;s a cardiac index of 2.64 L/min/m². Calculate it from heart rate and stroke volume, ventricular volumes or the Fick oxygen method.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
