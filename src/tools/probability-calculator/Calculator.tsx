"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { allOf, atLeastOnce, noneOf, oddsFor, twoEvents, type Rel } from "@/lib/probability";

/** Accepts 0.25, 25%, 1/4. */
function prob(s: string) {
  const t = s.trim();
  if (/^\d*\.?\d+%$/.test(t)) return Number(t.slice(0, -1)) / 100;
  const m = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (m) return Number(m[1]) / Number(m[2]);
  return t === "" ? NaN : Number(t);
}
const pct = (x: number) => (Number.isFinite(x) ? `${Number((x * 100).toPrecision(6))}%` : "–");
const dec = (x: number) => (Number.isFinite(x) ? String(Number(x.toPrecision(6))) : "–");
const odds = (p: number) => (p <= 0 ? "0 : 1" : p >= 1 ? "certain" : `${Number(oddsFor(p).toPrecision(4))} : 1`);

export default function ProbabilityCalculator() {
  const [s, set] = useUrlState({ m: "two", a: "0.5", b: "0.4", rel: "indep", x: "", p: "1/6", n: "4", fav: "1", tot: "6" });
  const mode = (["two", "repeat", "single"].includes(s.m) ? s.m : "two") as "two" | "repeat" | "single";
  const rel = (["indep", "exclusive", "joint", "cond"].includes(s.rel) ? s.rel : "indep") as Rel;
  const a = prob(s.a), b = prob(s.b), x = prob(s.x), p = prob(s.p), n = Math.round(Number(s.n));
  const fav = Number(s.fav), tot = Number(s.tot);
  const inRange = (v: number) => v >= 0 && v <= 1;
  let err: string | null = null;
  if (mode === "two") err = !inRange(a) ? "Enter P(A) between 0 and 1 (or 0%–100%, or a fraction like 1/4)." : !inRange(b) ? "Enter P(B) between 0 and 1." : (rel === "joint" || rel === "cond") && !inRange(x) ? (rel === "joint" ? "Enter P(A and B)." : "Enter P(B | A).") : null;
  if (mode === "repeat") err = !inRange(p) ? "Enter the probability of the event on one try (0–1, %, or a fraction)." : !(n >= 1 && n <= 100000) ? "Enter the number of tries (1–100,000)." : null;
  if (mode === "single") err = !(tot > 0) ? "Enter the total number of equally likely outcomes." : !(fav >= 0 && fav <= tot) ? "Favorable outcomes must be between 0 and the total." : null;
  const t = !err && mode === "two" ? twoEvents(a, b, rel, x) : null;
  if (t && !t.valid) err = rel === "exclusive" ? "Mutually exclusive events can't have P(A) + P(B) above 1." : "These probabilities aren't consistent: P(A and B) must be no more than P(A) or P(B), and P(A or B) no more than 1.";
  const relLabel: Record<Rel, string> = { indep: "Independent", exclusive: "Mutually exclusive", joint: "I know P(A and B)", cond: "I know P(B | A)" };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Probability calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "two", label: "Two events (A, B)" }, { id: "repeat", label: "Repeated tries" }, { id: "single", label: "Single event" }]} />
          {mode === "two" && <>
            <div className="grid grid-cols-2 gap-3">
              <div><label htmlFor="a" className="label">P(A)</label><input id="a" className="field" value={s.a} onChange={(e) => set("a", e.target.value)} /></div>
              <div><label htmlFor="b" className="label">P(B)</label><input id="b" className="field" value={s.b} onChange={(e) => set("b", e.target.value)} /></div>
            </div>
            <div><label htmlFor="rel" className="label">How are A and B related?</label><select id="rel" className="field" value={rel} onChange={(e) => set("rel", e.target.value)}>{(Object.keys(relLabel) as Rel[]).map((k) => <option key={k} value={k}>{relLabel[k]}</option>)}</select></div>
            {(rel === "joint" || rel === "cond") && <div><label htmlFor="x" className="label">{rel === "joint" ? "P(A and B)" : "P(B | A)"}</label><input id="x" className="field" value={s.x} onChange={(e) => set("x", e.target.value)} /></div>}
            <p className="text-xs subtle">Enter probabilities as decimals (0.25), percentages (25%) or fractions (1/4).</p>
          </>}
          {mode === "repeat" && <div className="grid grid-cols-2 gap-3">
            <div><label htmlFor="p" className="label">Probability on one try</label><input id="p" className="field" value={s.p} onChange={(e) => set("p", e.target.value)} /><p className="mt-1 text-xs subtle">e.g. 1/6 for rolling a six</p></div>
            <Field id="n" label="Number of independent tries" value={s.n} onChange={(v) => set("n", v)} min={1} inputMode="numeric" />
          </div>}
          {mode === "single" && <div className="grid grid-cols-2 gap-3">
            <Field id="fav" label="Favorable outcomes" value={s.fav} onChange={(v) => set("fav", v)} min={0} />
            <Field id="tot" label="Total equally likely outcomes" value={s.tot} onChange={(v) => set("tot", v)} min={0} />
          </div>}
        </form>
        {mode === "two" ? (
          <ResultCard error={err} label="P(A or B)" value={t && !err ? <span data-testid="union">{pct(t.union)}</span> : "–"}>
            {t && !err && <>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="P(A and B)" v={<span data-testid="both">{pct(t.both)}</span>} />
                <Stat k="P(A or B)" v={dec(t.union)} />
                <Stat k="P(neither)" v={<span data-testid="neither">{pct(t.neither)}</span>} />
                <Stat k="P(exactly one)" v={pct(t.exactlyOne)} />
                <Stat k="P(not A) / P(not B)" v={`${pct(t.notA)} / ${pct(t.notB)}`} />
                <Stat k="P(A | B) / P(B | A)" v={<span data-testid="cond">{pct(t.aGivenB)} / {pct(t.bGivenA)}</span>} />
                <Stat k="P(A only) / P(B only)" v={`${pct(a - t.both)} / ${pct(b - t.both)}`} />
                <Stat k="Odds of A or B" v={odds(t.union)} />
              </dl>
              <details className="mt-3" open>
                <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                  <li>P(A and B) = {rel === "indep" ? `P(A) × P(B) = ${dec(a)} × ${dec(b)}` : rel === "exclusive" ? "0 (they can't both happen)" : rel === "joint" ? "given" : `P(A) × P(B | A) = ${dec(a)} × ${dec(x)}`} = {dec(t.both)}</li>
                  <li>P(A or B) = P(A) + P(B) − P(A and B) = {dec(a)} + {dec(b)} − {dec(t.both)} = {dec(t.union)}</li>
                  <li>P(neither) = 1 − P(A or B) = {dec(t.neither)}</li>
                  <li>P(A | B) = P(A and B) ÷ P(B) = {dec(t.aGivenB)}</li>
                </ol>
              </details>
              <svg viewBox="0 0 240 120" className="mt-3 w-full max-w-xs" role="img" aria-label="Venn diagram of events A and B" data-testid="venn">
                <circle cx={95} cy={60} r={48} fill="var(--color-brand-500)" fillOpacity={0.25} stroke="var(--color-brand-600)" />
                <circle cx={145} cy={60} r={48} fill="#d97706" fillOpacity={0.2} stroke="#d97706" />
                <text x={70} y={63} fontSize={10} textAnchor="middle" fill="currentColor">{pct(a - t.both)}</text>
                <text x={120} y={63} fontSize={10} textAnchor="middle" fill="currentColor">{pct(t.both)}</text>
                <text x={172} y={63} fontSize={10} textAnchor="middle" fill="currentColor">{pct(b - t.both)}</text>
                <text x={60} y={14} fontSize={10} fill="currentColor">A</text><text x={175} y={14} fontSize={10} fill="currentColor">B</text>
                <text x={234} y={116} fontSize={8} textAnchor="end" fill="currentColor">neither {pct(t.neither)}</text>
              </svg>
            </>}
          </ResultCard>
        ) : mode === "repeat" ? (
          <ResultCard error={err} label={`P(at least once in ${n} tries)`} value={err ? "–" : <span data-testid="atleast">{pct(atLeastOnce(p, n))}</span>}>
            {!err && <>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Stat k="Never happens" v={<span data-testid="never">{pct(noneOf(p, n))}</span>} />
                <Stat k={`Happens all ${n} times`} v={pct(allOf(p, n))} />
                <Stat k="Expected number of times" v={dec(p * n)} />
                <Stat k="Tries for a 50% / 95% chance" v={p > 0 && p < 1 ? `${Math.ceil(Math.log(0.5) / Math.log(1 - p))} / ${Math.ceil(Math.log(0.05) / Math.log(1 - p))}` : "–"} />
              </dl>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                <li>P(never) = (1 − p)ⁿ = (1 − {dec(p)})^{n} = {dec(noneOf(p, n))}</li>
                <li>P(at least once) = 1 − P(never) = {dec(atLeastOnce(p, n))}</li>
              </ol>
              <p className="mt-2 text-xs subtle">For exactly k successes out of n, use the binomial distribution calculator.</p>
            </>}
          </ResultCard>
        ) : (
          <ResultCard error={err} label="Probability" value={err ? "–" : <span data-testid="single">{pct(fav / tot)}</span>}>
            {!err && <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="As a decimal" v={dec(fav / tot)} />
              <Stat k="As a fraction" v={`${fav} / ${tot}`} />
              <Stat k="Probability it doesn't happen" v={pct(1 - fav / tot)} />
              <Stat k="Odds for / against" v={`${fav} : ${tot - fav} / ${tot - fav} : ${fav}`} />
            </dl>}
          </ResultCard>
        )}
      </div>
    </div>
  );
}
