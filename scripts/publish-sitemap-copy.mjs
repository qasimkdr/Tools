// Postbuild: publish an identical copy of the static sitemap at /sitemap-v2.xml (owner request 2026-11-29).
// Search Console can stay stuck on "Couldn't fetch" for a submitted sitemap URL; a fresh URL makes it fetch again.
// Both files are kept and listed in robots.txt. The copy is made from the fresh export, so it can never drift.
import { readFileSync, writeFileSync } from "node:fs";

const src = "out/sitemap.xml", dest = "out/sitemap-v2.xml";
const xml = readFileSync(src, "utf8");
if (!xml.startsWith('<?xml') || !xml.includes("<urlset") || !xml.trimEnd().endsWith("</urlset>")) throw new Error(`${src} is not a complete XML urlset`);
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!locs.length) throw new Error(`${src} has no URLs`);
if (new Set(locs).size !== locs.length) throw new Error(`${src} has duplicate URLs`);
const bad = locs.filter((u) => !/^https:\/\/mathico\.xyz\/[^?#]*$/.test(u));
if (bad.length) throw new Error(`Unexpected sitemap URLs: ${bad.slice(0, 3).join(", ")}`);
if (Buffer.byteLength(xml) > 50 * 1024 * 1024 || locs.length > 50000) throw new Error("Sitemap exceeds Google limits");
writeFileSync(dest, xml);
const robots = readFileSync("out/robots.txt", "utf8");
for (const f of ["sitemap.xml", "sitemap-v2.xml"]) if (!robots.includes(`Sitemap: https://mathico.xyz/${f}`)) throw new Error(`robots.txt does not list ${f}`);
console.log(`Published ${dest} (${locs.length} URLs, identical to ${src}); robots.txt lists both.`);
