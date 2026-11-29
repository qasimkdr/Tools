"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { COUNTRIES, addVat, rateFrom, removeVat, round2 } from "@/lib/vat";

const money = (x: number, cur: string) => (Number.isFinite(x) ? `${cur}${round2(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "–");

export default function VatCalculator() {
  const [s, set] = useUrlState({ m: "add", amt: "100", rate: "20", c: "uk", cur: "£", net: "", gross: "", items: "Item A,2,50|Item B,1,30" });
  const mode = (["add", "remove", "rate", "items"].includes(s.m) ? s.m : "add") as "add" | "remove" | "rate" | "items";
  const amt = Number(s.amt), rate = Number(s.rate), cur = s.cur.slice(0, 3);
  const country = COUNTRIES.find((c) => c.id === s.c);
  const rateErr = !(rate >= 0 && rate <= 100) ? "Enter a VAT rate from 0% to 100%." : null;
  let err: string | null = null; let res = { net: NaN, vat: NaN, gross: NaN }; let found = NaN;
  const lines = s.items.split("|").filter(Boolean).slice(0, 20).map((l) => { const [name = "", q = "", p = ""] = l.split(","); return { name, q: Number(q) || 0, p: Number(p) || 0 }; });
  if (mode === "add") { err = rateErr ?? (s.amt === "" || !(amt >= 0) ? "Enter the net price (before VAT)." : null); res = addVat(amt, rate); }
  else if (mode === "remove") { err = rateErr ?? (s.amt === "" || !(amt >= 0) ? "Enter the gross price (including VAT)." : null); res = removeVat(amt, rate); }
  else if (mode === "rate") { const n = Number(s.net), g = Number(s.gross); found = rateFrom(n, g); err = !(n > 0) ? "Enter the net amount." : !(g >= n) ? "The gross amount must be at least the net amount." : null; res = { net: n, vat: g - n, gross: g }; }
  else { const net = lines.reduce((a, l) => a + l.q * l.p, 0); err = rateErr ?? (net > 0 ? null : "Add at least one item with a quantity and price."); res = addVat(net, rate); }
  const setLine = (i: number, k: 0 | 1 | 2, v: string) => { const arr = lines.map((l) => [l.name, String(l.q || ""), String(l.p || "")]); arr[i][k] = v.replace(/[,|]/g, " "); set("items", arr.map((a) => a.join(",")).join("|")); };
  const label = mode === "add" ? "Price including VAT" : mode === "remove" ? "Price excluding VAT" : mode === "rate" ? "VAT rate" : "Invoice total (incl. VAT)";
  const main = mode === "add" || mode === "items" ? money(res.gross, cur) : mode === "remove" ? money(res.net, cur) : `${Math.round(found * 1000) / 1000}%`;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="VAT calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "add", label: "Add VAT" }, { id: "remove", label: "Remove VAT" }, { id: "rate", label: "Find the rate" }, { id: "items", label: "Invoice items" }]} />
          {mode !== "rate" && <>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="c" className="label">Country</label>
                <select id="c" className="field" value={country?.id ?? "custom"} onChange={(e) => { set("c", e.target.value); const cc = COUNTRIES.find((x) => x.id === e.target.value); if (cc) { set("rate", String(cc.rates[0])); set("cur", cc.id === "uk" ? "£" : "€"); } }}>
                  {COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}<option value="custom">Other / custom rate</option>
                </select>
              </div>
              <Field id="rate" label="VAT rate" suffix="%" value={s.rate} onChange={(v) => set("rate", v)} min={0} />
            </div>
            {country && <div role="group" aria-label="Rates" className="flex flex-wrap gap-2">{country.rates.map((x, i) => (
              <button key={x} type="button" aria-pressed={rate === x} onClick={() => set("rate", String(x))} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${rate === x ? "border-[var(--color-brand-600)] bg-[var(--color-brand-600)] text-white" : "border-[var(--border)] muted"}`}>{x}% {i === 0 ? "standard" : x === 0 ? "zero" : "reduced"}</button>))}</div>}
          </>}
          {(mode === "add" || mode === "remove") && <div className="grid grid-cols-[1fr_5rem] gap-3">
            <Field id="amt" label={mode === "add" ? "Net price (excluding VAT)" : "Gross price (including VAT)"} value={s.amt} onChange={(v) => set("amt", v)} min={0} />
            <div><label htmlFor="cur" className="label">Currency</label><input id="cur" className="field" value={s.cur} maxLength={3} onChange={(e) => set("cur", e.target.value)} /></div>
          </div>}
          {mode === "rate" && <div className="grid grid-cols-2 gap-3">
            <Field id="net" label="Net amount" value={s.net} onChange={(v) => set("net", v)} min={0} />
            <Field id="gross" label="Gross amount" value={s.gross} onChange={(v) => set("gross", v)} min={0} />
          </div>}
          {mode === "items" && <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="items">
              <thead><tr className="text-left text-xs subtle"><th className="pb-1 pr-2 font-medium">Item</th><th className="pr-2 font-medium">Qty</th><th className="pr-2 font-medium">Unit price (net)</th><th className="font-medium">Net</th></tr></thead>
              <tbody>{lines.map((l, i) => <tr key={i}>
                <td className="py-0.5 pr-2"><input aria-label={`Item ${i + 1} name`} className="field !py-1.5 min-w-[7rem]" value={l.name} onChange={(e) => setLine(i, 0, e.target.value)} /></td>
                <td className="pr-2"><input aria-label={`Item ${i + 1} quantity`} type="number" min={0} className="field !py-1.5 w-16" value={l.q || ""} onChange={(e) => setLine(i, 1, e.target.value)} /></td>
                <td className="pr-2"><input aria-label={`Item ${i + 1} unit price`} type="number" min={0} step="any" className="field !py-1.5 w-24" value={l.p || ""} onChange={(e) => setLine(i, 2, e.target.value)} /></td>
                <td className="tabular-nums">{money(l.q * l.p, cur)}</td></tr>)}</tbody>
            </table>
            <div className="mt-2 flex gap-2 text-xs">
              <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("items", `${s.items}|,1,`)} disabled={lines.length >= 20}>+ Add item</button>
              {lines.length > 1 && <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("items", s.items.split("|").slice(0, -1).join("|"))}>Remove last</button>}
            </div>
          </div>}
        </form>
        <ResultCard error={err} label={label} value={err ? "–" : <span data-testid="out">{main}</span>}>
          {!err && <>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Net (excl. VAT)" v={<span data-testid="net">{money(res.net, cur)}</span>} />
              <Stat k={`VAT${mode !== "rate" ? ` at ${rate}%` : ""}`} v={<span data-testid="vat">{money(res.vat, cur)}</span>} />
              <Stat k="Gross (incl. VAT)" v={<span data-testid="gross">{money(res.gross, cur)}</span>} />
              {mode !== "rate" && <Stat k="VAT as a share of the gross price" v={`${Math.round((rate / (100 + rate)) * 100000) / 1000}%`} />}
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {(mode === "add" || mode === "items") && <><li>{mode === "items" ? `Net total = Σ qty × price = ${money(res.net, cur)}` : `Net = ${money(amt, cur)}`}</li><li>VAT = net × {rate} ÷ 100 = {money(res.vat, cur)}</li><li>Gross = net + VAT = {money(res.gross, cur)} (or net × {1 + rate / 100})</li></>}
                {mode === "remove" && <><li>Net = gross ÷ (1 + {rate}/100) = {money(amt, cur)} ÷ {1 + rate / 100} = {money(res.net, cur)}</li><li>VAT = gross − net = {money(res.vat, cur)} (or gross × {rate}/{100 + rate})</li></>}
                {mode === "rate" && <li>Rate = (gross ÷ net − 1) × 100 = ({s.gross} ÷ {s.net} − 1) × 100 = {Math.round(found * 1000) / 1000}%</li>}
              </ol>
            </details>
            {mode === "remove" && rate > 0 && <p className="mt-3 text-xs subtle">Don&apos;t just take {rate}% off the gross price: that gives {money(amt * (1 - rate / 100), cur)}, which is too low. VAT is {rate}% of the net price, so divide by {1 + rate / 100}.</p>}
          </>}
        </ResultCard>
      </div>
      <div>
        <h2 className="text-base font-semibold">VAT rates by country (2026)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="rates">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Country</th><th className="px-3">Standard</th><th className="px-3">Reduced / other</th></tr></thead>
            <tbody>{COUNTRIES.map((c) => <tr key={c.id} className="border-t border-[var(--border)]"><td className="px-3 py-1">{c.name}</td><td className="px-3 font-semibold">{c.rates[0]}%</td><td className="px-3">{c.rates.slice(1).map((x) => `${x}%`).join(", ")}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Which rate applies depends on the product or service; check your tax authority&apos;s guidance. Rates change, so confirm before invoicing.</p>
      </div>
    </div>
  );
}
