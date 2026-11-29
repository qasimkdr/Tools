"use client";
import { ResultCard, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { evaluate, fmtV } from "@/lib/expr";

const EXAMPLES = ["3 + 4 × (2 − 5)^2", "8 ÷ 2(2 + 2)", "1/2 + 2/3 × 3/4", "−3^2 + (−3)^2", "[12 − (4 + 2)] ÷ 3", "√(16) + 2^-2", "0.1 + 0.2 × 5"];
const KEYS = ["(", ")", "^", "÷", "×", "−", "+", "√("];

export default function NumericalExpressionCalculator() {
  const [s, set] = useUrlState({ e: "3 + 4 × (2 − 5)^2" });
  const r = evaluate(s.e);
  const err = typeof r === "string" ? r : null;
  const res = typeof r === "string" ? null : r;
  const dec = res ? (Number.isInteger(res.value.f) ? res.value.f.toLocaleString("en-US") : String(Number(res.value.f.toPrecision(12)))) : "";
  const frac = res?.value.q && res.value.q.d !== 1n ? fmtV(res.value, true) : null;
  const mixed = res?.value.q && res.value.q.d !== 1n ? (() => { const { n, d } = res.value.q!; const whole = n / d, rem = (n < 0n ? -n : n) % d; return whole !== 0n ? `${whole < 0n || n < 0n ? "−" : ""}${(whole < 0n ? -whole : whole).toString()} ${rem}/${d}` : null; })() : null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Numerical expression calculator">
          <div>
            <label htmlFor="e" className="label">Numerical expression</label>
            <input id="e" className="field font-mono text-lg" value={s.e} onChange={(ev) => set("e", ev.target.value)} spellCheck={false} autoComplete="off" />
            <p className="mt-1 text-xs subtle">Use + − × ÷ (or * /), ^ for powers, brackets ( ) [ ] {"{ }"}, fractions like 3/4, decimals, √( ) or sqrt( ) and abs( ).</p>
          </div>
          <div role="group" aria-label="Insert symbol" className="flex flex-wrap gap-2">{KEYS.map((k) => (
            <button key={k} type="button" className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-mono text-sm font-semibold" onClick={() => set("e", s.e + k)}>{k}</button>))}
            <button type="button" className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-semibold" onClick={() => set("e", "")}>Clear</button>
          </div>
          <div>
            <span className="label">Examples</span>
            <div className="flex flex-wrap gap-2">{EXAMPLES.map((x) => <button key={x} type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 font-mono text-xs muted hover:text-[var(--text)]" onClick={() => set("e", x)}>{x}</button>)}</div>
          </div>
        </form>
        <ResultCard error={err} label="Value" value={res ? <span data-testid="out">{fmtV(res.value)}</span> : "–"}>
          {res && <>
            <p className="mt-1 font-mono text-sm muted">{res.start}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Decimal" v={<span data-testid="dec">{dec}</span>} />
              {frac && <Stat k="Fraction" v={<span data-testid="frac">{frac}</span>} />}
              {mixed && <Stat k="Mixed number" v={mixed} />}
              <Stat k="Steps" v={String(res.steps.length)} />
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step (order of operations)</summary>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm" data-testid="steps">
                {res.steps.map((st, i) => <li key={i}><span className="subtle">{st.rule}</span><br /><span className="font-mono">= {st.expr}</span></li>)}
              </ol>
            </details>
          </>}
        </ResultCard>
      </div>
    </div>
  );
}
