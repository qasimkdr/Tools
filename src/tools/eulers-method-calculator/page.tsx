import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/eulers-method-calculator/Calculator";
import Content from "@/tools/eulers-method-calculator/Content";
import meta from "@/tools/eulers-method-calculator/meta";
import { faq } from "@/tools/eulers-method-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p><strong>Euler&apos;s method</strong> approximates the solution of dy/dx = f(x, y) by stepping along the tangent line: <strong>yₙ₊₁ = yₙ + h·f(xₙ, yₙ)</strong>. For dy/dx = x + y with y(0) = 1 and h = 0.1, ten steps give y(1) ≈ <strong>3.187485</strong>, while the exact answer is 3.436564. Enter your equation for every step, a table, a graph and a comparison with improved Euler and Runge–Kutta.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
