import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/rc-filter-calculator/Calculator";
import Content from "@/tools/rc-filter-calculator/Content";
import meta from "@/tools/rc-filter-calculator/meta";
import { faq } from "@/tools/rc-filter-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>The cutoff frequency of a first-order RC filter is <strong>f<sub>c</sub> = 1 ÷ (2πRC)</strong>, the same for low-pass and high-pass. A 1 kΩ resistor with a 1 µF capacitor gives <strong>159.2 Hz</strong>, where the output is 70.7% (−3 dB) of the input. Calculate the cutoff, or the resistor or capacitor for the cutoff you want, plus the time constant, gain and phase at any frequency and a Bode plot.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
