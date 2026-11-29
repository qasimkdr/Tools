"use client";
import { ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { parseNumbers, summarize } from "@/lib/descriptive";
import { fiveNumber } from "@/lib/fiveNum";
import { autoUnit, fmtUnit, stemLeaf } from "@/lib/stemLeaf";

const r = (x: number) => (Number.isFinite(x) ? String(Number(x.toPrecision(10))) : "–");
const UNITS = ["auto", "0.01", "0.1", "1", "10", "100"];

export default function StemAndLeafPlotGenerator() {
  const [s, set] = useUrlState({ d: "12, 15, 21, 24, 24, 28, 31, 33, 35, 36, 42, 47, 51", d2: "", u: "auto", sp: "1", out: "0", two: "0" });
  const two = s.two === "1";
  const p1 = parseNumbers(s.d), p2 = parseNumbers(s.d2);
  const f1 = fiveNumber(p1.nums, "tukey");
  const drop = s.out === "1" && f1 ? (x: number) => x >= f1.lower && x <= f1.upper : () => true;
  const xs = p1.nums.filter(drop), ys = two ? p2.nums : undefined;
  const all = ys ? xs.concat(ys) : xs;
  const err = p1.bad.length ? `Couldn't read: ${p1.bad.slice(0, 5).join(", ")}` : two && p2.bad.length ? `Couldn't read in data set 2: ${p2.bad.slice(0, 5).join(", ")}` : xs.length < 2 ? "Enter at least two numbers, separated by commas, spaces or new lines." : two && (!ys || ys.length < 1) ? "Enter the second data set for a back-to-back plot." : null;
  const unit = s.u === "auto" ? (all.length ? autoUnit(all) : 1) : Number(s.u);
  const split = (s.sp === "2" ? 2 : s.sp === "5" ? 5 : 1) as 1 | 2 | 5;
  const rows = err ? [] : stemLeaf(xs, unit, split, ys);
  const rowCount = rows.length;
  const tooMany = rowCount > 60;
  const sum = summarize(xs), fn = fiveNumber(xs, "exclusive");
  const keyEx = xs.length ? xs[0] : 0;
  const exN = Math.round(keyEx / unit), exStem = Math.trunc(exN / 10), exLeaf = Math.abs(exN) % 10;
  const removed = p1.nums.length - xs.length;
  const text = rows.map((row) => two ? `${[...(row.leaves2 ?? [])].reverse().join(" ").padStart(20)} | ${row.stem} | ${row.leaves.join(" ")}` : `${row.stem.padStart(4)} | ${row.leaves.join(" ")}`).join("\n");

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Stem and leaf plot generator">
          <Segmented label="Plot" value={two ? "1" : "0"} onChange={(v) => set("two", v)} options={[{ id: "0", label: "One data set" }, { id: "1", label: "Back-to-back (two sets)" }]} />
          <div>
            <label htmlFor="d" className="label">{two ? "Data set 1 (right side)" : "Data"}</label>
            <textarea id="d" rows={4} className="field font-mono" value={s.d} onChange={(e) => set("d", e.target.value)} spellCheck={false} />
          </div>
          {two && <div>
            <label htmlFor="d2" className="label">Data set 2 (left side)</label>
            <textarea id="d2" rows={3} className="field font-mono" value={s.d2} onChange={(e) => set("d2", e.target.value)} spellCheck={false} placeholder="e.g. 18, 22, 25, 30, 34, 40" />
          </div>}
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label htmlFor="u" className="label">Leaf unit</label><select id="u" className="field" value={s.u} onChange={(e) => set("u", e.target.value)}>{UNITS.map((u) => <option key={u} value={u}>{u === "auto" ? `Auto (${fmtUnit(unit)})` : u}</option>)}</select></div>
            <div><label htmlFor="sp" className="label">Split stems</label><select id="sp" className="field" value={String(split)} onChange={(e) => set("sp", e.target.value)}><option value="1">No (one line per stem)</option><option value="2">Into 2 (0–4, 5–9)</option><option value="5">Into 5 (0–1, 2–3 …)</option></select></div>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={s.out === "1"} onChange={(e) => set("out", e.target.checked ? "1" : "0")} /> Leave out outliers (Tukey&apos;s 1.5 × IQR fences)</label>
        </form>
        <ResultCard error={err || (tooMany ? `That gives ${rowCount} stems. Choose a larger leaf unit.` : null)} label="Stem-and-leaf plot" value={<span data-testid="nstems">{rowCount} stems · {xs.length + (ys?.length ?? 0)} values</span>}>
          {!err && !tooMany && <>
            <div className="mt-3 overflow-x-auto rounded-xl bg-[var(--surface-2)] p-3">
              <table className="font-mono text-sm" data-testid="plot">
                <thead><tr className="text-left text-xs subtle">{two && <th className="pr-3 text-right">Set 2 leaves</th>}<th className="pr-3 text-right">Stem</th><th>{two ? "Set 1 leaves" : "Leaf"}</th></tr></thead>
                <tbody>{rows.map((row) => <tr key={row.key}>
                  {two && <td className="pr-3 text-right">{[...(row.leaves2 ?? [])].reverse().join(" ")}</td>}
                  <td className="border-r border-[var(--border)] pr-3 text-right font-semibold">{row.stem}</td>
                  <td className="pl-3">{row.leaves.join(" ")}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-2 text-sm" data-testid="key">Key: {exStem}|{exLeaf} = {r(exN * unit)} (leaf unit {fmtUnit(unit)})</p>
            {removed > 0 && <p className="text-xs subtle">{removed} outlier{removed > 1 ? "s" : ""} left out.</p>}
            {sum && fn && <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <Stat k="Count" v={sum.n} />
              <Stat k="Minimum / maximum" v={`${r(sum.min)} / ${r(sum.max)}`} />
              <Stat k="Median" v={<span data-testid="median">{r(sum.median)}</span>} />
              <Stat k="Mean" v={r(Math.round(sum.mean * 1e4) / 1e4)} />
              <Stat k="Mode" v={sum.modes.length ? sum.modes.map(r).join(", ") : "none"} />
              <Stat k="Range" v={r(sum.range)} />
              <Stat k="Sum" v={r(sum.sum)} />
              <Stat k="Q1 / Q3" v={`${r(fn.q1)} / ${r(fn.q3)}`} />
            </dl>}
            <button type="button" className="btn-ghost mt-3 text-sm" onClick={() => navigator.clipboard?.writeText(text)}>Copy plot as text</button>
          </>}
        </ResultCard>
      </div>
      {!err && sum && <div>
        <h2 className="text-base font-semibold">Sorted data</h2>
        <p className="mt-2 break-words font-mono text-sm" data-testid="sorted">{[...xs].sort((a, b) => a - b).map(r).join(", ")}</p>
      </div>}
    </div>
  );
}
