import ToolLayout from "@/components/ToolLayout";
import Calculator from "@/tools/tv-mounting-height-calculator/Calculator";
import Content from "@/tools/tv-mounting-height-calculator/Content";
import meta from "@/tools/tv-mounting-height-calculator/meta";
import { faq } from "@/tools/tv-mounting-height-calculator/faq";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: meta.title, description: meta.description, path: `/${meta.slug}/` });

export default function Page() {
  return (
    <ToolLayout tool={meta} faq={faq}
      intro={<p>Mount a TV so the <strong>center of the screen is at your seated eye height</strong>. With eyes 42 in off the floor, a 65-inch 16:9 TV (31.9 in tall) goes with its center at 42 in, its bottom edge at <strong>26.1 in</strong> and its top at 57.9 in. Enter your TV size, eye height and viewing distance below for the exact heights, wall-plate position, tilt over a fireplace and the best viewing distance.</p>}
      calculator={<Calculator />}>
      <Content />
    </ToolLayout>
  );
}
