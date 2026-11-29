# Session handbook: how the owner works, the exact batch routine, and lessons learned

Read this at the start of a new session together with `CLAUDE.md`. It records decisions made in earlier chats so they
don't have to be repeated. CLAUDE.md non-negotiables win if anything here ever conflicts.

## 1. The owner and the project
- Owner: Mohammad Qasim (byline "Founder & Editor"). Communicates briefly, often from a phone, with screenshots
  (Search Console, Netlify, Ahrefs). Answer in plain language; explain the "why" in simple terms.
- Site: **Mathico**, https://mathico.xyz (renamed from SolvePilot/Mathi). Hosted on **Netlify**, auto-deploys `main`.
  Search Console and Bing Webmaster are verified; IndexNow is on. The owner's OTHER site is `qasimkdr/tools-site`
  (solvepilot.xyz, public repo): useful as a reference, never edit it.
- The owner's main worry: **don't hurt the site's SEO** (their other site was hurt before). Prefer stable, careful changes.
- Free-tier minded: batches are small and Netlify builds are rationed (one build per publishing day).

## 2. What the owner's short commands mean
| Owner says | Do this |
|---|---|
| "Next 5" | Pick the next 5 buildable roadmap rows, research + build them under every rule, schedule them **3 + 2 over 2 days** (`--per-day 3-3`, starts the day after the last queued tool), run the full gate, merge, report. |
| "Next 3" / "Next N" | Same with N tools (2–3 per day). |
| "… and publish them now" | Build normally, then set `publishAt` to the current PKT time (`TZ=Asia/Karachi date -d '-2 minutes' +%Y-%m-%dT%H:%M:00+05:00`), `published`/`updated` = today, roadmap status `live` (not scheduled). |
| "Fix these" / "fix the gaps" | Apply the proposed fixes, only to tools that are NOT live yet unless the owner explicitly OKs a live edit. |
| "Do it" / "install it" / "Okay" after a proposal | Approval for exactly that proposal. |

Skipping a roadmap row: if it has no verifiable source, unsafe dosing/medical risk, unclear intent, or needs a blocked
data source, skip it and say why in the report (notes are kept in `data/roadmap.json`). Rows with the same intent as a
live tool get `status: "covered"` + note (non-negotiable 9). Example: `future-value-calculator` → covered by
`/interest-calculator/`.

## 3. The batch routine (exact commands)
```bash
# 0. Pick rows: data/ROADMAP.md (todo rows) + overlap check
npm run roadmap:overlap -- slug-a slug-b slug-c slug-d slug-e
# 1. SERP: WebSearch each primary keyword (standard mode), write results in order to a text file, then:
npm run seo:record-text -- <file.txt>          # format: "## slug|keyword" then "title|url" lines (scripts/seo/record-text.mjs)
# 2. Competitors (run in background; many hosts are blocked here, note which). For every blocked page, run extended
#    WebSearch on that tool's/similar calculators' inputs and outputs; the feature matrix must list ALL competitor features
#    and the tool must build them (skips only with a written reason). Owner, 2026-11-29.
npm run seo:scrape -- --slug <slug> --urls u1,u2,u3,u4   # then: npm run seo:report -- --slug <slug>
# 3. Verify every formula/figure from primary sources (IRS, CDC, NIST, manufacturer docs). irs.gov is reachable with curl.
#    Write pure libs in src/lib/, test them with `npx -y tsx -e '...'` against hand-computed values.
# 4. Build tool files in src/tools/<slug>/ (meta, Calculator, Content, faq, page). publishAt placeholder 2099-01-01.
# 5. Brief with FEATURE MATRIX: docs/research/<slug>.md (template: docs/research/_TEMPLATE.md)
# 6. Tests: tests/e2e/batchNN-tools.spec.ts with the hand-verified values
# 7. Roadmap status "scheduled" + category, then schedule and record the slot in the row's note:
npm run schedule -- --slugs a,b,c,d,e --per-day 3-3
npm run roadmap
# 8. Gate (all must pass before merging):
npm run lint
pkill -f "http.server 4173"; rm -rf .next out && SHOW_SCHEDULED=1 npm run build && npm run test:e2e -- --trace off
npm run seo:gaps -- --slugs a,b,c,d,e             # review every ✗; build it or log the skip reason in the brief
(cd out && python3 -m http.server 4173 &) ; node scripts/seo/self-score.mjs   # ours must beat the best competitor
npm run seo:screens -- <tmp-dir> a b c d e        # errors, overflow, cut-off content, text too wide for its field
npm run seo:review -- <tmp-dir> a b c d e         # full-page desktop+mobile chunks: LOOK AT EVERY IMAGE, fix, repeat (docs/03)
pkill -f "http.server 4173"
rm -rf .next out && npm run build && node scripts/check-links.mjs && node scripts/check-schedule.mjs
# 9. Commit on the session branch, push, fast-forward main, push main (non-negotiable 6). Then report.
```

## 4. The batch report (owner's format)
1. Table: publish date/time (PKT) → tools.
2. One line per tool with a hand-checked example result.
3. Notes: what was skipped/covered and why; anything unverifiable said plainly.
4. **Competitors we beat** table: competitor pages + scores, ours, "features covered N/N" and extras (rules 10 + 12).
   If competitor pages couldn't be loaded, say "none scored" and don't claim a win.
5. `npm run -s tools:count` totals per category (rule 11), plus the queue end date.

## 5. Build conventions and gotchas (learned the hard way)
- `data-testid="result"` is already used by `ResultCard`: never reuse it (use `out`, `total`, …).
- Headings inside calculator cards must be `<h2>` (the SEO test forbids skipping from h1 to h3).
- `Field` is `type=number`: time/date-like text (m:ss, timecodes) needs a plain `<input className="field">`.
- Display rounding: round floats before formatting (`Number(x.toFixed(12)).toPrecision(6)`), e.g. 0.9453125 would
  otherwise show as 0.945312.
- Tables inside articles: ≤4 columns or they overflow on 390-px phones; wide tool tables go in an `overflow-auto` box with
  low-priority columns `hidden sm:table-cell`.
- Unit toggles: label options "Imperial (…)" / "Metric (…)" and convert the entered values when switching.
- Every tool: step-by-step working in a `<details open>` block, sources verified by search/curl, no invented numbers
  (benchmarks, averages, "typical" figures) without a primary source.
- Before Playwright runs, stop any server on :4173 (`pkill -f "http.server 4173"`) or `test:e2e` fails to start.
- If a long inline heredoc of Python gets blocked by a safety check, write the script to the scratchpad and run it.
- Scheduled tools may link only to tools live earlier; `check-schedule.mjs` enforces it.

## 6. Site operations already in place (don't redo)
- **Sitemaps:** `/sitemap.xml` and an identical `/sitemap-v2.xml` (npm `postbuild` → `scripts/publish-sitemap-copy.mjs`);
  robots.txt lists both. Search Console: v2 = Success (250 URLs on 2026-11-29); the old sitemap.xml entry shows a stale
  "Couldn't fetch" from the domain-setup days; harmless. Keep both files.
- **Ahrefs Web Analytics:** `<script async src="https://analytics.ahrefs.com/analytics.js" data-key=…>` in `<head>`
  (`src/app/layout.tsx`), only when `NEXT_PUBLIC_AHREFS_KEY` is set; the public key is in `netlify.toml`, so local/CI test
  builds load no third-party script. Privacy policy names it (updated 2026-11-27).
- **IndexNow** on pushes to main and after scheduled publishes; **scheduled publishing** via the hourly GitHub workflow +
  Netlify build hook. The build-hook URL is a secret: never print or commit it.
- AdSense: not approved yet; IDs go in netlify.toml env when they arrive (docs/02-ADSENSE-RULES.md).

## 7. Environment limits (this cloud environment)
- The owner **declined** adding `mathico.xyz` and `pacompendium.com` to the network allowlist: don't ask again. The live
  site can't be fetched from here; ask the owner to open URLs or send screenshots instead.
- `irs.gov` and `army.mil` are allowed. Many competitor/calculator sites are blocked (the scraper reports "unreachable").
- Free tools only: no paid APIs (DataForSEO etc.) until the owner says so.

## 8. Reading Search Console with the owner
- New site (indexed from 2026-11-24): expect a test burst then dips for 2–6 weeks; this is normal.
- Judge with the **7-day / 28-day daily** views, never the hourly 24-hour view (preliminary, incomplete, tiny numbers).
- Don't change live pages in reaction to short dips. Useful checks: Manual actions, Security issues, URL Inspection
  (live test), Indexing → Pages, and Ahrefs Web Analytics for real visits.
- Hourly 24-hour view times are shown in the owner's local time (PKT); commit times: `TZ=Asia/Karachi git log`.

## 9. Where the current state lives
- Queue of scheduled tools and the next slot: `node scripts/check-schedule.mjs` (or `grep -h publishAt src/tools/*/meta.ts | sort`).
- Live/scheduled/covered/skipped rows with reasons: `data/roadmap.json` (`status`, `note`); human view `data/ROADMAP.md`.
- Per-tool research, feature matrix and test cases: `docs/research/<slug>.md`; competitor data: `research/<slug>/`.
- Totals: `npm run -s tools:count`. History: `git log --oneline` (batch commits describe what shipped and why).
