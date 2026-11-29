#!/usr/bin/env node
// Visual check for new tools: desktop 1366 (light) + mobile 390 (dark) screenshots, page errors and horizontal overflow.
// Serve the build first:  (cd out && python3 -m http.server 4173 &)   then:
//   npm run seo:screens -- <outDir> <slug> [slug...]
// Stop the server afterwards (pkill -f "http.server 4173"), or Playwright's webServer can't start for test:e2e.
import { chromium } from "playwright";
import fs from "node:fs";

const [outDir, ...slugs] = process.argv.slice(2);
if (!outDir || !slugs.length) { console.error("Usage: npm run seo:screens -- <outDir> <slug> [slug...]"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch();
const problems = [];
for (const s of slugs) {
  for (const [w, h, dark] of [[1366, 900, false], [390, 844, true]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: dark ? "dark" : "light" });
    p.on("pageerror", (e) => problems.push(`${s}: ${e.message}`));
    await p.goto(`http://localhost:4173/${s}/`);
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${outDir}/${s}-${w}.png` });
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
      const wide = await p.evaluate(() => [...document.querySelectorAll("main *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !String(e.className).includes("grid-3d")).slice(0, 3).map((e) => `${e.tagName} "${(e.textContent || "").slice(0, 40)}"`));
      problems.push(`${s} @${w}px: horizontal overflow (${wide.join("; ")})`);
    }
    await p.close();
  }
}
await b.close();
console.log(problems.length ? problems.join("\n") : `OK: ${slugs.length} page(s), no errors, no overflow`);
process.exit(problems.length ? 1 : 0);
