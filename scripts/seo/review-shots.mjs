#!/usr/bin/env node
// Visual REVIEW shots (docs/03 Step 6, mandatory every batch): full page at desktop 1366 + mobile 390, cut into readable chunks.
// The site has one light theme, so there are no dark shots. Serve the build on :4173 first (SHOW_SCHEDULED=1 build for queued tools):
//   npm run seo:review -- <outDir> <slug> [slug...]   → <outDir>/<slug>-<width>-l-<n>.png ; open and LOOK at every one.
import { chromium } from "playwright";
import fs from "node:fs";

const [outDir, ...slugs] = process.argv.slice(2);
if (!outDir || !slugs.length) { console.error("Usage: npm run seo:review -- <outDir> <slug> [slug...]"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch();
for (const s of slugs) {
  for (const [w, chunk] of [[1366, 1400], [390, 1500]]) {
    // reducedMotion "reduce" shows every scroll-reveal section (they fade out off-screen otherwise, leaving blank areas).
    const p = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: "light", reducedMotion: "reduce" });
    await p.goto(`http://localhost:4173/${s}/`);
    await p.waitForTimeout(600);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    let i = 0;
    for (let y = 0; y < H; y += chunk, i++)
      await p.screenshot({ path: `${outDir}/${s}-${w}-l-${i}.png`, fullPage: true, clip: { x: 0, y, width: w, height: Math.min(chunk, H - y) } });
    console.log(`${s} @${w}px: ${i} image(s)`);
    await p.close();
  }
}
await b.close();
