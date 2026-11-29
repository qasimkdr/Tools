#!/usr/bin/env node
// Record several SERPs at once from a plain-text file (faster than one seo:record call per keyword).
//   npm run seo:record-text -- research/_serp-batch.txt
// File format (one block per tool; titles/URLs in the exact order the web search returned them, never invented):
//   ## <slug>|<keyword>
//   <title>|<url>
//   <title>|<url>
// Each block is passed to scripts/seo/serp-record.mjs (--slug <slug> --kw <keyword> --page <slug>).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const file = process.argv[2];
if (!file) { console.error("Usage: npm run seo:record-text -- <file.txt>"); process.exit(1); }
const blocks = [];
for (const raw of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
  const line = raw.trim();
  if (!line) continue;
  if (line.startsWith("## ")) { const [slug, ...kw] = line.slice(3).split("|"); blocks.push({ slug: slug.trim(), kw: kw.join("|").trim(), results: [] }); continue; }
  if (!blocks.length) throw new Error(`Result line before any "## slug|keyword" header: ${line}`);
  const i = line.lastIndexOf("|");
  if (i < 0) throw new Error(`Expected "title|url": ${line}`);
  blocks[blocks.length - 1].results.push({ title: line.slice(0, i).trim(), url: line.slice(i + 1).trim() });
}
for (const b of blocks) {
  if (!b.slug || !b.kw || !b.results.length) throw new Error(`Incomplete block for "${b.slug}"`);
  const tmp = path.join(os.tmpdir(), `serp-${b.slug}-${Date.now()}.json`);
  fs.writeFileSync(tmp, JSON.stringify(b.results));
  const out = execFileSync("node", ["scripts/seo/serp-record.mjs", "--slug", b.slug, "--kw", b.kw, "--file", tmp, "--page", b.slug], { encoding: "utf8" });
  fs.unlinkSync(tmp);
  console.log(`${b.slug}: ${out.trim().split("\n").pop()}`);
}
