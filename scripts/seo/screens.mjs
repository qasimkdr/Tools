#!/usr/bin/env node
// Automated visual checks for new tools (desktop 1366 + mobile 390): page errors, sideways scroll, content cut off at the edge,
// text too wide for its field. Then run seo:review and LOOK at the full-page shots (docs/03).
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
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push(`${s} @${w}px: page scrolls sideways`);
    // Content cut off at the screen edge (e.g. a card with overflow:hidden) — unless it sits in a real horizontal scroller.
    const cut = await p.evaluate(() => {
      const scrolls = (el) => { for (let a = el.parentElement; a; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if ((o === "auto" || o === "scroll") && a.getBoundingClientRect().right <= innerWidth + 1) return true; } return false; };
      return [...document.querySelectorAll("main *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > innerWidth + 1 && !String(e.className).includes("grid-3d") && !scrolls(e); })
        .slice(0, 3).map((e) => `${e.tagName} "${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 40)}"`);
    });
    // Text that doesn't fit its box: a select's chosen option or an input's value wider than the field (e.g. "6.67" shown as "6").
    const clipped = await p.evaluate(() => {
      const ctx = document.createElement("canvas").getContext("2d");
      return [...document.querySelectorAll("main select, main input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=date])")].filter((el) => {
        const cs = getComputedStyle(el); if (el.offsetParent === null) return false;
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const text = el.tagName === "SELECT" ? el.selectedOptions[0]?.text || "" : el.value;
        const room = el.offsetWidth - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (el.tagName === "SELECT" ? 20 : 0); // select: arrow
        return text && ctx.measureText(text).width > room + 1;
      }).slice(0, 4).map((el) => `${el.tagName.toLowerCase()} "${(el.tagName === "SELECT" ? el.selectedOptions[0]?.text : el.value).slice(0, 30)}"`);
    });
    if (clipped.length) problems.push(`${s} @${w}px: text doesn't fit its field (${clipped.join("; ")})`);
    if (cut.length) problems.push(`${s} @${w}px: content cut off at the edge (${cut.join("; ")})`);
    await p.close();
  }
}
await b.close();
console.log(problems.length ? problems.join("\n") : `OK: ${slugs.length} page(s), no errors, no overflow`);
process.exit(problems.length ? 1 : 0);
