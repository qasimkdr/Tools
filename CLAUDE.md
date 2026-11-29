# Mathico (formerly SolvePilot) — agent instructions (read this first, then only the doc you need)

Static Next.js 16 calculator site (`output: "export"`). Goal: rank on Google + AdSense approval. Quality > quantity.

**New session? Read `docs/08-SESSION-HANDBOOK.md` first**: what the owner's short commands mean ("Next 5" = build 5,
schedule 3 + 2 over two days), the exact batch routine and commands, the report format, gotchas, and what is already set up.

## Read-on-demand docs (don't load all of them every time)
| Task | Read |
|---|---|
| Start of a session / "Next N" / report format | `docs/08-SESSION-HANDBOOK.md` |
| Build the next tool | `docs/03-TOOL-BUILD-WORKFLOW.md` (the full checklist; it links to the others) |
| Write the article/FAQ | `docs/04-CONTENT-TEMPLATE.md` |
| SEO decisions / is a skill's advice outdated? | `docs/01-SEO-RULES.md` |
| Ads, policy, YMYL, legal pages | `docs/02-ADSENSE-RULES.md` |
| Styling / animation | `docs/05-DESIGN-SYSTEM.md` |
| Links between tools | `docs/06-INTERNAL-LINKING.md` |
| SERP + competitor research (DataForSEO, Playwright) | `docs/07-SEO-RESEARCH-PIPELINE.md` |
| Why we do it this way / roadmap strategy | `docs/00-PROJECT-SUMMARY.md` |

## What to build next
`data/ROADMAP.md` (ordered; first row with status `todo`). Machine data: `data/roadmap.json` (keywords, volumes, KD, competitor URLs per page).
After publishing a tool, set its `status` to `live` in `data/roadmap.json` (status survives `npm run roadmap`).
Rows with status `hold` are policy-sensitive: never build without the owner's OK.

## Architecture (token-saving: reuse, don't rewrite)
- `src/components/ToolLayout.tsx` = the page template for EVERY tool (hero, calculator card, article, FAQ, related, schema, ads).
- A tool = `src/tools/<slug>/{meta.ts, Calculator.tsx, Content.tsx, faq.ts}` + its page module.
  **New tools are SCHEDULED (owner rule 2026-11-25):** put the page module at `src/tools/<slug>/page.tsx` (copy an existing
  `src/app/<tool>/page.tsx`, ≈15 lines) and NEVER create `src/app/<slug>/`. After a batch passes all checks, run
  `npm run schedule -- --slugs a,b,c` (batches of 2–3 tools; 2–3 tools/day sharing ONE random time 09:00–21:00 PKT = one
  Netlify build per day; writes `publishAt`/`published`/`updated`). Do NOT add scheduled tools to `registry.ts`: the prebuild
  generates `src/tools/scheduled-registry.ts`, so a queued tool only touches its own folder and Netlify skips that push
  (`scripts/netlify-ignore.mjs`).
  `scripts/publish-scheduled.mjs` (prebuild) gives a tool a route only once `publishAt` has passed; until then it has no page,
  no sitemap entry and no links. The hourly `.github/workflows/publish-scheduled.yml` rebuilds Netlify when a slot passes and
  pings IndexNow. A scheduled tool may only link to tools that are live or publish earlier (`scripts/check-schedule.mjs`).
  Roadmap status for queued tools: `"scheduled"` (note the date); it counts as live once published.
- Register in `src/tools/registry.ts` → sitemap, hubs, home, related links and the header search (`SiteSearch` + `src/lib/search.ts`, typo-tolerant, uses name/keywords/short) update automatically.
- Shared math/date helpers in `src/lib/` (`date.ts`, add `money.ts`, `units.ts` … as needed). Pure functions only.
- Server components by default; only the interactive calculator is `"use client"`.

## Commands
- `npm run build` → static site in `out/` (includes `sitemap.xml`, `robots.txt`). Must pass before commit.
- **FREE MODE research (current):** `npm run seo:batch -- next --size 5` → WebSearch each keyword → `npm run seo:record -- --slug <id> --kw "…" --file r.json`
  → `npm run seo:batch -- run --size 5` → reports in `research/<id>/report.md`, progress in `research/INDEX.md`.
  Many keywords at once: `npm run seo:record-text -- <file.txt>` ("## slug|keyword" then "title|url" lines).
  After building: `npm run seo:gaps -- --slugs <ids>` → feature-parity checklist `research/<id>/gaps.md` (rule 12).
  Screenshots + phone-overflow check: serve `out/` on :4173, `npm run seo:screens -- <dir> <slugs>`. `npm run seo:check` = browser health check.
  **Visual review is mandatory every batch:** `npm run seo:review -- <dir> <slugs>` (full-page desktop + mobile chunks), then OPEN
  and inspect every image and fix what you see before committing (docs/03 Step 6).
  Details: `docs/07-SEO-RESEARCH-PIPELINE.md`.
  Paid mode later: `npm run seo:research -- --slug <slug>` (DataForSEO).
- `npm run test:e2e` → Playwright SEO + functional tests on the static build (desktop + mobile). Must pass before commit.
  With scheduled tools in the queue: `SHOW_SCHEDULED=1 npm run build && npm run test:e2e` (tests the whole queue), then
  `npm run build && node scripts/check-links.mjs` (production view: no live page links to a hidden tool).
- `npm run lint` (tsc). `npm run roadmap` regenerates roadmap from `data/source/*.xlsx`.
- Sitemaps: `/sitemap.xml` + identical `/sitemap-v2.xml` (npm `postbuild`, `scripts/publish-sitemap-copy.mjs`); robots.txt lists
  both; Search Console reads v2 (Success). Keep both.
- Ahrefs Web Analytics: script in `src/app/layout.tsx` `<head>`, only when `NEXT_PUBLIC_AHREFS_KEY` is set (netlify.toml), so
  test builds have no third-party script.
- Hosting: Netlify (`netlify.toml`, publish `out`), auto-deploys `main`; daily rebuild via build hook in `.github/workflows/daily-build.yml`.
- IndexNow (Bing): key file `public/271741e4e3c340c1a727f239846ca9c1.txt`, `scripts/indexnow.mjs`; pushes to main submit changed pages, Actions → daily-build → Run workflow with "indexnow_all" submits everything.
- Visual check: `cd out && python3 -m http.server 4173` + `npm run seo:review` (desktop 1366 + mobile 390; the site is light-only).

## Non-negotiables
1. Never link to an unpublished page. Never publish a thin/placeholder page.
2. Every tool page: unique title (≤60) + meta description (140–160), one H1, answer-first intro, formula, worked example, FAQ (5–8), ≥3 internal links in body + related block, last-updated date.
3. No fake reviews/ratings schema, no keyword stuffing, no auto-generated filler. Write for the user first.
4. Keep JS small: no new runtime dependency without a reason written in the PR/commit.
5. Never fabricate volumes, rankings or competitor facts. No live data → say so and stop that step.
6. Owner instruction (2026-11-22, standing approval): work and push on the Claude session branch, then MERGE TO `main`
   AUTOMATICALLY (fast-forward) once the batch is finished and `npm run lint` + `npm run build` + `npm run test:e2e` all pass.
   If anything fails, do NOT merge: fix it or report it. `main` deploys to production. Call out any edit to an
   already-live page in the commit message. Never force-push `main`. Still ask first for anything outside normal tool/content
   work (deleting pages, changing URLs, renaming the brand/domain, policy-hold tools).
7. Free tools only for now: no paid APIs/services. Don't scrape Google directly (ToS); use the WebSearch tool + `seo:record`.
8. Owner rule (2026-11-22): **LIVE TOOLS ARE FROZEN.** Never edit a published tool's files (`src/tools/<slug>/*`, its page,
   title, meta, URL, content) — changes can cost rankings. Shared code may change only if live pages render identically
   (run the full e2e suite). Exceptions only with the owner's explicit OK (e.g. a factual/legal error).
9. Owner rule (2026-11-22): **NO MATCHING TOOLS.** Before building, run `npm run roadmap:overlap -- <slugs>` and compare
   keyword lists with live tools. If a todo page has the same intent as a live tool, set its `status` to `"covered"` with a
   `note` ("covered by /<slug>/ (why)") in `data/roadmap.json` and skip it — do not build it and do not extend the live tool.
   Overlaps between two not-yet-built pages: merge them into one new tool (your call).
10. Owner rule (2026-11-22): every batch report ends with **"Competitors we beat"**: per tool, the researched competitor
   pages with their scores and what our page does better (format: `docs/03-TOOL-BUILD-WORKFLOW.md` Step 7).
11. Owner rule (2026-11-22): every batch report also ends with the **total number of published tools and the count per
   category** (run `npm run -s tools:count`).
12. Owner rule (2026-11-26): **FEATURE PARITY + MORE.** During competitor research, record every competitor feature
   (inputs/options, modes, units, outputs, tables/charts, actions, content sections, FAQ topics) in a feature matrix in
   `docs/research/<slug>.md`. The tool must cover ALL relevant competitor features, then add extra ones that searchers
   want (more detail than any competitor). Verify with `npm run seo:gaps -- --slugs <slugs>` after building; every ✗ is
   built or logged as skipped with a reason (irrelevant, filler essay, unverifiable data, unsafe). Never copy their text,
   never invent data to match a feature. When the crawler can't open a competitor (blocked host), use extended WebSearch
   to list that tool's and 5+ similar calculators' inputs/outputs, and build those too (owner, 2026-11-29: "cover all the
   features our competitors have; add extra ones only if required to perform better"). Word count is NOT a target (owner, 2026-11-26): fewer words than competitors is
   fine; match their features and topics, never pad. Details: `docs/03-TOOL-BUILD-WORKFLOW.md` Step 2.5.
13. Environment (owner, 2026-11): the owner DECLINED allowlisting `mathico.xyz` and `pacompendium.com`: don't ask again; ask the
   owner for screenshots of live pages/Search Console instead. Never print or commit the Netlify build-hook URL (secret).
   Search Console is judged on 7/28-day daily views; never change live pages because of short dips (docs/08 §8).
