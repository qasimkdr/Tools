# Tool build workflow (follow top to bottom for every tool)

Reference implementation: `src/tools/days-from-today/` + `src/app/days-from-today/`. Copy its shape.

## Step 0 — Pick
Open `data/ROADMAP.md` → first `todo` row. Pull its data:
```bash
python3 -I -c "import json;p=[x for x in json.load(open('data/roadmap.json'))['pages'] if x['slug']=='SLUG'][0];print(json.dumps(p,indent=1))"
```
You get: primary keyword, volume, KD, all merged keywords (≤40), competitor URLs (calculator.net / omnicalculator ranking pages).

## Step 1 — Cluster & intent (≈5 min)
- Group the page's keywords into: **core intent** (the tool), **sub-questions** (→ H2/FAQ), **variants** (→ quick-pick
  presets, table rows, or separate programmatic pages only if they have ≥1,000 volume AND the SERP ranks dedicated URLs).
- Drop keywords whose intent is different (the source data has some mis-merges, e.g. "elapsed time calculator" inside
  Ratio Calculator → that belongs to a time tool). Note it in the research file and fix ALIASES in `scripts/build-roadmap.py`.
- **Cross-tool overlap gate (mandatory):** `npm run roadmap:overlap -- <slug>`. If a LIVE tool already serves the same
  intent → mark the page `status: "covered"` + `note` in `data/roadmap.json` and skip it. Never build a matching tool and
  never edit a live tool to absorb keywords (owner rule: live tools are frozen). If two *unbuilt* pages overlap
  (e.g. interest / compound / simple interest), build ONE tool and mark the other(s) covered by it.
- Keyword clustering per tool: every keyword in the page's group (from `data/roadmap.json`) is assigned to core intent,
  H2/FAQ, preset/table, or dropped (different intent) — record the mapping in `docs/research/<slug>.md`.

## Step 2 — SERP & competitor research (3–4 competitors minimum)
**Free mode (current):** WebSearch → `npm run seo:record` → `npm run seo:scrape` → `npm run seo:report`
(see `07-SEO-RESEARCH-PIPELINE.md`). This writes `research/<slug>/report.md` with real competitor structure.

1. `WebSearch` the primary keyword + 1–2 top secondary keywords (standard mode). Record the top 10 URLs and the SERP
   features shown (featured snippet, People Also Ask, AI Overview, video, calculators-in-SERP).
2. Read the top 3–4 ranking tool pages (web-fetch agent). If the environment blocks the host, record that and use the
   SERP titles/snippets + known product behaviour; don't invent specifics.
3. Fill `docs/research/<slug>.md` from `docs/research/_TEMPLATE.md`: per competitor → title, H1, inputs/options,
   outputs, content sections, word count estimate, FAQ, tables, schema, UX/ads problems, **gaps**.
4. Write the "How we beat them" list: at least 5 concrete items (extra inputs/units, edge cases, explanation depth,
   tables, charts, copy/share/print, mobile UX, speed, accuracy fixes, sources).

## Step 2.5 — Feature matrix: cover everything they have, then more (owner rule 2026-11-26)
1. From `research/<slug>/report.md` (§3 feature table, inputs, §9 article structure), `competitors.json` and the SERP
   snippets of pages the crawler couldn't open, list **every** competitor feature in a matrix in `docs/research/<slug>.md`:

   | Feature (input, mode, unit, output, table, chart, action, section, FAQ topic) | Who has it | Ours: build / already / skip (why) |
   |---|---|---|

   Include calculator modes (e.g. "solve for X"), extra inputs (gates, openings, slopes), unit systems, result extras
   (cost, materials, schedules, charts), actions (copy, share, print, download), and content topics/sections.
   **Blocked competitor pages (common here):** don't stop at SERP snippets. Run extended WebSearch queries such as
   "<keyword> calculator inputs <competitor>" and "<keyword> calculator features pace/terrain/…" to read the inputs, modes and
   outputs of the blocked tools and of 5+ other ranking calculators, and add every feature found to the matrix (owner, 2026-11-29).
2. **Build all relevant items.** Skip only with a written reason: irrelevant to the intent, generic filler essay
   ("why you need a fence"), data we can't verify from a primary source (never invent numbers to match a feature),
   or unsafe advice.
3. **Then add extras only where they help searchers** (owner: "only if required, so we perform better"), not for padding: answers to PAA/related questions, edge cases, reverse modes,
   comparison tables, planning timelines, worked examples with the tool's own numbers, printable charts.
4. After building: `SHOW_SCHEDULED=1 npm run build && npm run seo:gaps -- --slugs <slugs>` writes
   `research/<slug>/gaps.md` (competitor features/sections/FAQs vs our built page). The text matching is heuristic:
   review every ✗ and either fix it or log the skip reason in the brief's matrix.
5. Word count is not a goal (owner, 2026-11-26): a shorter page is fine when it covers the features and topics.
   Never add words to match a competitor's length.
6. The batch report states per tool: "features covered N/N (skipped: … because …)" and the extras added.

## Step 3 — Build the calculator (`src/tools/<slug>/Calculator.tsx`)
- `"use client"`; pure math in `src/lib/*.ts` (reusable + testable). Validate inputs; never show NaN/Infinity.
- Live results (no "Calculate" button needed unless heavy). Result card: big primary answer (`text-gradient`),
  secondary stats grid, explanation line ("how we got this"), copy/share. Units toggle (US/metric) where relevant.
- Sync inputs to the query string (`history.replaceState`) so results are shareable.
- Accessible: every input has a `<label>`, groups have `role="group"` + `aria-label`, result region `aria-live="polite"`.
- Hand-check 5 cases including edge cases (zero, huge, negative, leap year, rounding). Write them in the research file.

## Step 4 — Write content (`Content.tsx`, `faq.ts`) → follow `04-CONTENT-TEMPLATE.md`

1. `src/tools/<slug>/meta.ts` (ToolMeta: title ≤60, description 140–160, category, keywords, `related` 2–6 slugs,
   `publishAt: "2099-01-01T12:00:00+05:00"` as a placeholder until `npm run schedule` sets the real slot).
   `related` and body links may only point to tools that are live or publish EARLIER (`scripts/check-schedule.mjs`).
   `sources`: 1–3 official/primary references (`{ name, url }`, prefer .gov/.edu/standards bodies, else Wikipedia) rendered
   as a "Sources" list. Only URLs returned by a search or already verified — never guess a URL. Byline/author (Mohammad Qasim,
   Founder & Editor) and the Copy/Share/Print result actions come from `ToolLayout`/`ResultCard` automatically.
2. Page module at `src/tools/<slug>/page.tsx` (copy another tool's `page.tsx`, change imports + intro). NEVER create
   `src/app/<slug>/` and NEVER add scheduled tools to `src/tools/registry.ts`: the prebuild generates the route and
   `scheduled-registry.ts` once `publishAt` has passed (CLAUDE.md, Architecture).
3. Date-dependent tools take `buildISO` (page passes `BUILD_ISO` from `@/lib/build`; calculator uses `useToday(buildISO)`).
4. Do NOT edit live tools to add reverse links (live tools are frozen). Put strong matches in the NEW tool's `related`; the
   engine scores reciprocal links, so live pages' auto-generated related blocks pick the new tool up without touching their files.
5. If a new category gets its first tool, its hub page/nav links appear automatically.
6. After all checks pass: `npm run schedule -- --slugs a,b,c --per-day 3-3` (see `08-SESSION-HANDBOOK.md` for the exact routine).

## Step 6 — QA gate (all must pass)
- `npm run lint && npm run build` → 0 errors.
- `out/<slug>/index.html` exists, has correct `<title>`, description, canonical, one `<h1>`, JSON-LD.
- `grep -c '<url>' out/sitemap.xml` increased.
- `npm run test:e2e` passes (SEO checks on every sitemap URL, internal links, no console errors, no mobile overflow).
  Add a functional spec `tests/e2e/<slug>.spec.ts` with 2–3 hand-verified calculations.
- Automated visual checks: serve `out/` on :4173, `npm run seo:screens -- <dir> <slugs>` flags page errors, sideways scrolling,
  content cut off at the screen edge (e.g. inside a card) and text that doesn't fit its field (select option / input value).
- **Visual REVIEW (owner, 2026-11-29: mandatory, not optional):** `npm run seo:review -- <dir> <slugs>` writes FULL-PAGE shots,
  desktop 1366 + mobile 390, in chunks (`<slug>-<w>-l-<n>.png`). OPEN AND LOOK AT EVERY CHUNK of every new tool (Read tool)
  before committing: clipped/truncated text, cramped 3-column rows on phones, odd wrapping (e.g. "R-" / "8.8"), empty or
  wrong step lines, misleading labels (a negative "reduction"), tables wrapping numbers. Fix, rebuild, look again. Report what
  you checked and fixed. The site has one light theme (no dark mode), so no dark shots are needed. Common fixes: base grid
  `grid-cols-[minmax(0,1fr)]` so wide tables scroll inside the card; selects with long options full width on phones
  (`col-span-2 sm:col-span-1` or `grid gap-3 sm:grid-cols-2`); `whitespace-nowrap` on number cells; tables ≤4 columns.
- `npm run seo:gaps -- --slugs <new slugs>` (Step 2.5): no unreviewed ✗ left in `research/<slug>/gaps.md`.
- `npm run seo:self -- --slugs <new slugs>` (serve `out/` on :4173): our page must score ≥ the best researched competitor
  on the same rubric (`research/SELF-SCORE.md`). If behind, fix the real gap (content, sources, features), not the wording.
- Run the `seo-check` skill mentally against `01-SEO-RULES.md` §1 (skip its outdated items — see §4 there).

## Step 7 — Ship
- Set `status: "live"` for the slug in `data/roadmap.json`, run `npm run roadmap`.
- Commit: `feat(tool): <Name>` with the research highlights in the body. Push to the Claude session branch, then fast-forward merge to `main` automatically when lint + build + e2e all pass (owner standing approval, 2026-11-22). If anything fails, don't merge.
- Tell the owner: URL to submit in Search Console.
- **End every batch report with a "Competitors we beat" section** (owner request, 2026-11-22). Per tool: the competitor
  pages actually researched (domain + their score /30 from `research/<slug>/report.md`), then 2–4 concrete things our page
  does that they don't (from the brief's "Gaps beaten"). Facts only from the report; say "partial research (N pages)" when
  fewer than 4. Add "features covered N/N" (from the matrix) and the extras nobody else has. Never claim we outrank anyone — rankings aren't known until Search Console data exists.

## Pace
Target **5–10 finished tools per working session**, not 50/day. See `00-PROJECT-SUMMARY.md` §Publishing pace.
