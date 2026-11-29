"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { bigPow, realPow, simplify, solveBase, solveExponent } from "@/lib/exponent";
import { parseQ, toStr } from "@/lib/rational";

const fmt = (x: number) => {
  if (!Number.isFinite(x)) return "–";
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e15 || a < 1e-6)) return x.toExponential(10).replace(/\.?0+e/, "e");
  return Number(x.toPrecision(12)).toLocaleString("en-US", { maximumFractionDigits: 10 });
};
const sci = (x: number) => (Number.isFinite(x) && x !== 0 ? x.toExponential(6).replace(/\.?0+e/, "e").replace("e+", " × 10^").replace("e-", " × 10^-") : String(x));

export default function ExponentCalculator() {
  const [s, set] = useUrlState({ m: "power", b: "2", n: "10", r: "1024", ex: "x^3 * x^-5 / x^2" });
  const mode = (["power", "base", "exp", "rules"].includes(s.m) ? s.m : "power") as "power" | "base" | "exp" | "rules";
  const b = Number(s.b), r = Number(s.r);
  const nq = parseQ(s.n);
  const n = nq ? Number(nq.n) / Number(nq.d) : NaN;
  let err: string | null = null, main = "", label = "", exact: string | null = null;
  let val = NaN;
  if (mode === "power") {
    label = `${s.b}^${s.n}`;
    if (s.b === "" || !Number.isFinite(b)) err = "Enter a base.";
    else if (!nq) err = "Enter an exponent: a whole number, decimal or fraction like 1/2.";
    else if (b === 0 && n < 0) err = "Zero to a negative power is undefined (it would divide by zero).";
    else {
      val = realPow(b, nq);
      if (Number.isNaN(val)) err = "An even root of a negative number isn't a real number (e.g. (−8)^(1/2)).";
      else if (Number.isInteger(b) && nq.d === 1n && nq.n >= 0n) { const big = bigPow(BigInt(b), Number(nq.n)); if (big !== null) exact = big.toString(); }
      main = exact && exact.length <= 24 ? Number(exact).toLocaleString("en-US") : fmt(val);
      if (exact && exact.length > 24) main = sci(val);
    }
  } else if (mode === "base") {
    label = `Base x where x^${s.n} = ${s.r}`;
    val = solveBase(r, n);
    err = !nq || n === 0 ? "Enter a non-zero exponent." : !Number.isFinite(r) ? "Enter the result." : r < 0 && !(nq.d === 1n && nq.n % 2n === 1n) ? "A negative result needs an odd whole-number exponent." : null;
    if (!err && r < 0) val = -Math.pow(-r, 1 / n);
    main = fmt(val);
  } else if (mode === "exp") {
    label = `Exponent n where ${s.b}^n = ${s.r}`;
    val = solveExponent(r, b);
    err = !(b > 0) || b === 1 ? "Enter a positive base other than 1." : !(r > 0) ? "Enter a positive result." : null;
    main = fmt(val);
  }
  const simp = mode === "rules" ? simplify(s.ex) : null;
  if (mode === "rules" && typeof simp === "string") err = simp;
  const sres = simp && typeof simp !== "string" ? simp : null;
  const posForm = sres ? (sres.exp.n === 0n ? "1" : sres.exp.n > 0n ? `${sres.v}^${toStr(sres.exp)}` : `1 / ${sres.v}^${toStr({ n: -sres.exp.n, d: sres.exp.d })}`) : "";
  const intB = Number.isInteger(b) && Math.abs(b) <= 1e6;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Exponent calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "power", label: "bⁿ" }, { id: "base", label: "Solve base" }, { id: "exp", label: "Solve exponent" }, { id: "rules", label: "Simplify (exponent rules)" }]} />
          {mode === "rules" ? <div>
            <label htmlFor="ex" className="label">Expression (one variable)</label>
            <input id="ex" className="field font-mono" value={s.ex} onChange={(e) => set("ex", e.target.value)} spellCheck={false} autoComplete="off" />
            <p className="mt-1 text-xs subtle">Examples: x^3 * x^-5 / x^2 · (a^2)^-3 * a · y^(1/2) * y^(3/2)</p>
          </div> : <div className="grid grid-cols-2 gap-3">
            {mode !== "base" && <div><label htmlFor="b" className="label">Base (b)</label><input id="b" className="field tabular-nums" inputMode="decimal" value={s.b} onChange={(e) => set("b", e.target.value)} /></div>}
            {mode !== "exp" && <div><label htmlFor="n" className="label">Exponent (n)</label><input id="n" className="field tabular-nums" inputMode="decimal" value={s.n} onChange={(e) => set("n", e.target.value)} /><p className="mt-1 text-xs subtle">Fractions work: 1/2, -2/3</p></div>}
            {mode !== "power" && <Field id="r" label="Result" value={s.r} onChange={(v) => set("r", v)} />}
          </div>}
        </form>
        <ResultCard error={err} label={mode === "rules" ? "Single positive exponent" : label} value={err ? "–" : <span data-testid="out">{mode === "rules" ? posForm : main}</span>}>
          {!err && mode === "power" && <>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Scientific notation" v={<span data-testid="sci">{sci(val)}</span>} />
              <Stat k="Decimal" v={fmt(val)} />
              {exact && <Stat k="Digits" v={`${exact.replace("-", "").length}`} />}
              {nq && nq.d !== 1n && <Stat k="As a root" v={`${nq.d === 2n ? "√" : `${nq.d}√`}(${s.b})${nq.n !== 1n ? `^${nq.n}` : ""}`} />}
              {n < 0 && <Stat k="As a fraction" v={`1 / ${s.b}^${String(-n)}`} />}
            </dl>
            {exact && exact.length > 24 && <p className="mt-3 break-all font-mono text-xs" data-testid="exact">{exact}</p>}
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {nq && nq.d === 1n && nq.n >= 0n && nq.n <= 8n && <li>{s.b}^{s.n} = {Array.from({ length: Number(nq.n) }, () => `(${s.b})`).join(" × ") || "1 (anything to the power 0 is 1)"}</li>}
                {nq && nq.d === 1n && nq.n > 8n && <li>{s.b}^{s.n} = {s.b} multiplied by itself {String(nq.n)} times ({s.b} × {s.b} × … × {s.b})</li>}
                {n < 0 && <li>Negative exponent: b^−n = 1 ÷ b^n, so {s.b}^{s.n} = 1 ÷ {s.b}^{String(-n)} = 1 ÷ {fmt(1 / val)}</li>}
                {nq && nq.d !== 1n && <li>Fractional exponent: b^(p/q) = (q-th root of b)^p → {nq.d}-th root of {s.b} = {fmt(realPow(b, { n: 1n, d: nq.d }))}, raised to {String(nq.n)}</li>}
                <li>= <strong>{main}</strong></li>
              </ol>
            </details>
          </>}
          {!err && mode === "base" && <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps"><li>x = result^(1/n) = {s.r}^(1/{s.n})</li><li>= <strong>{main}</strong>; check: {fmt(val)}^{s.n} = {fmt(Math.pow(val, n))}</li></ol>}
          {!err && mode === "exp" && <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps"><li>n = log(result) ÷ log(base) = ln {s.r} ÷ ln {s.b}</li><li>= {fmt(Math.log(r))} ÷ {fmt(Math.log(b))} = <strong>{main}</strong></li></ol>}
          {!err && sres && <>
            <p className="mt-1 text-sm muted">Combined exponent: {sres.v}^{toStr(sres.exp)}</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
              {sres.steps.map((x) => <li key={x}>{x}</li>)}
              <li>{sres.exp.n < 0n ? `Negative exponent rule: ${sres.v}^${toStr(sres.exp)} = ${posForm}` : sres.exp.n === 0n ? "Zero exponent rule: anything (except 0) to the power 0 is 1" : `Result: ${posForm}`}</li>
            </ol>
          </>}
        </ResultCard>
      </div>
      {mode === "power" && !err && intB && <div>
        <h2 className="text-base font-semibold">Powers of {b}</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">n</th><th className="px-3">{b}ⁿ</th><th className="px-3">{b}⁻ⁿ</th></tr></thead>
            <tbody>{[0, 1, 2, 3, 4, 5, 6, 8, 10, 12].map((k) => <tr key={k} className="border-t border-[var(--border)]"><td className="px-3 py-1">{k}</td><td className="px-3">{fmt(Math.pow(b, k))}</td><td className="px-3">{b !== 0 ? fmt(Math.pow(b, -k)) : "–"}</td></tr>)}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
