"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { applySplit, lotBasis, sell, type Lot, type Method } from "@/lib/costBasis";

const usd = (x: number, d = 2) => (Number.isFinite(x) ? `${x < 0 ? "−" : ""}$${Math.abs(x).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })}` : "–");
const n4 = (x: number) => (Number.isFinite(x) ? (Math.round(x * 10000) / 10000).toLocaleString("en-US") : "–");
const METHODS: { id: Method; label: string }[] = [{ id: "fifo", label: "FIFO" }, { id: "lifo", label: "LIFO" }, { id: "hifo", label: "Highest cost" }, { id: "avg", label: "Average cost" }];
const SAMPLE = "2023-01-10~100~20~5|2024-06-01~50~30~5|2025-03-15~50~25~0";

export default function CostBasisCalculator() {
  const [s, set] = useUrlState({ lots: SAMPLE, split: "", qty: "120", px: "35", sf: "5", sd: "2025-12-01", m: "fifo" });
  const raw: Lot[] = s.lots.split("|").filter(Boolean).slice(0, 25).map((r) => { const [date = "", sh = "", p = "", f = ""] = r.split("~"); return { date, shares: Number(sh) || 0, price: Number(p) || 0, fees: Number(f) || 0 }; });
  const ratio = Number(s.split) > 0 ? Number(s.split) : 1;
  const lots = applySplit(raw, ratio);
  const method = (METHODS.some((x) => x.id === s.m) ? s.m : "fifo") as Method;
  const qty = Number(s.qty) || 0, px = Number(s.px), sf = Number(s.sf) || 0;
  const valid = lots.filter((l) => l.shares > 0 && l.price >= 0);
  const r = sell(valid, qty, method, s.sd);
  const err = !valid.length ? "Add at least one purchase with shares and a price." : qty < 0 ? "Shares sold can't be negative." : r.short ? `You're selling ${qty} shares but only own ${n4(r.totalShares)}.` : qty > 0 && !(px >= 0) ? "Enter the sale price per share." : null;
  const proceeds = qty * px - sf;
  const gain = proceeds - r.soldBasis;
  const share = (u: { shares: number }) => (qty > 0 ? u.shares / qty : 0);
  const lt = r.used.filter((u) => u.long === true), st = r.used.filter((u) => u.long === false);
  const gainOf = (arr: typeof r.used) => arr.reduce((a, u) => a + share(u) * proceeds - u.basis, 0);
  const setLot = (i: number, k: number, v: string) => { const a = raw.map((l) => [l.date, String(l.shares || ""), String(l.price || ""), String(l.fees || "")]); a[i][k] = v.replace(/[~|]/g, ""); set("lots", a.map((x) => x.join("~")).join("|")); };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Cost basis calculator">
          <div>
            <span className="label">Purchases (including reinvested dividends)</span>
            {/* one grid row per lot: date on its own line on phones, 4 columns from sm up (no sideways scrolling) */}
            <div className="space-y-2 text-sm" data-testid="lots">
              <div className="hidden grid-cols-[minmax(0,1.5fr)_1fr_1fr_1fr] gap-2 text-xs font-medium subtle sm:grid"><span>Date</span><span>Shares</span><span>Price</span><span>Fees</span></div>
              {raw.map((l, i) => <div key={i} className="grid grid-cols-3 gap-2 border-b border-[var(--border)] pb-2 sm:grid-cols-[minmax(0,1.5fr)_1fr_1fr_1fr] sm:border-0 sm:pb-0">
                <input aria-label={`Lot ${i + 1} date`} type="date" className="field col-span-3 !py-1.5 sm:col-span-1" value={l.date} onChange={(e) => setLot(i, 0, e.target.value)} />
                <label className="min-w-0"><span className="text-[11px] subtle sm:hidden">Shares</span><input aria-label={`Lot ${i + 1} shares`} placeholder="Shares" type="number" min={0} step="any" className="field w-full min-w-0 !py-1.5" value={l.shares || ""} onChange={(e) => setLot(i, 1, e.target.value)} /></label>
                <label className="min-w-0"><span className="text-[11px] subtle sm:hidden">Price</span><input aria-label={`Lot ${i + 1} price per share`} placeholder="Price $" type="number" min={0} step="any" className="field w-full min-w-0 !py-1.5" value={l.price || ""} onChange={(e) => setLot(i, 2, e.target.value)} /></label>
                <label className="min-w-0"><span className="text-[11px] subtle sm:hidden">Fees</span><input aria-label={`Lot ${i + 1} fees`} placeholder="Fees $" type="number" min={0} step="any" className="field w-full min-w-0 !py-1.5" value={l.fees || ""} onChange={(e) => setLot(i, 3, e.target.value)} /></label>
              </div>)}
            </div>
            <div className="mt-2 flex gap-2 text-xs">
              <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("lots", `${s.lots}|~~~`)} disabled={raw.length >= 25}>+ Add purchase</button>
              {raw.length > 1 && <button type="button" className="rounded-lg border border-[var(--border)] px-2.5 py-1 font-semibold" onClick={() => set("lots", s.lots.split("|").slice(0, -1).join("|"))}>Remove last</button>}
            </div>
          </div>
          <Field id="split" label="Stock split since purchase (optional)" value={s.split} onChange={(v) => set("split", v)} min={0} hint="2 for a 2-for-1 split, 0.5 for 1-for-2" />
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="label">Sale</legend>
            <Field id="qty" label="Shares sold" value={s.qty} onChange={(v) => set("qty", v)} min={0} />
            <Field id="px" label="Sale price per share" prefix="$" value={s.px} onChange={(v) => set("px", v)} min={0} />
            <Field id="sf" label="Sale fees" prefix="$" value={s.sf} onChange={(v) => set("sf", v)} min={0} />
            <div><label htmlFor="sd" className="label">Sale date</label><input id="sd" type="date" className="field" value={s.sd} onChange={(e) => set("sd", e.target.value)} /></div>
          </fieldset>
          <Segmented label="Method" value={method} onChange={(v) => set("m", v)} options={METHODS} />
        </form>
        <ResultCard error={err} label={qty > 0 ? (gain >= 0 ? "Capital gain" : "Capital loss") : "Total cost basis"} value={err ? "–" : <span data-testid="out">{qty > 0 ? usd(gain) : usd(r.totalBasis)}</span>}>
          {!err && <>
            <p className="mt-1 text-sm muted">{qty > 0 ? `Selling ${n4(qty)} shares (${METHODS.find((x) => x.id === method)!.label}): proceeds ${usd(proceeds)} − basis ${usd(r.soldBasis)}.` : `${n4(r.totalShares)} shares, average ${usd(r.avg, 4)} per share.`}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Total cost basis" v={<span data-testid="basis">{usd(r.totalBasis)}</span>} />
              <Stat k="Average cost per share" v={<span data-testid="avg">{usd(r.avg, 4)}</span>} />
              {qty > 0 && <>
                <Stat k="Basis of shares sold" v={<span data-testid="soldbasis">{usd(r.soldBasis)}</span>} />
                <Stat k="Net proceeds" v={usd(proceeds)} />
                {(lt.length > 0 || st.length > 0) && <><Stat k="Long-term (held > 1 year)" v={<span data-testid="lt">{usd(gainOf(lt))}</span>} /><Stat k="Short-term" v={<span data-testid="st">{usd(gainOf(st))}</span>} /></>}
                <Stat k="Shares left" v={n4(r.totalShares - qty)} />
                <Stat k="Basis left" v={usd(r.totalBasis - r.soldBasis)} />
              </>}
            </dl>
            {qty > 0 && <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Lots used</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {r.used.map((u, i) => <li key={i}>{n4(u.shares)} sh from {u.lot.date || "undated lot"} at {method === "avg" ? `average ${usd(r.avg, 4)}` : `${usd(lotBasis(u.lot) / u.lot.shares, 4)}/sh`} = {usd(u.basis)}{u.long === null ? "" : u.long ? " · long-term" : " · short-term"}</li>)}
                <li>Gain = ({n4(qty)} × {usd(px)} − {usd(sf)}) − {usd(r.soldBasis)} = <strong>{usd(gain)}</strong></li>
              </ol>
            </details>}
          </>}
        </ResultCard>
      </div>
      {!err && qty > 0 && <div>
        <h2 className="text-base font-semibold">Compare methods for this sale</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="compare">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Method</th><th className="px-3">Basis sold</th><th className="px-3">Gain / loss</th></tr></thead>
            <tbody>{METHODS.map((m) => { const x = sell(valid, qty, m.id, s.sd); return <tr key={m.id} className={`border-t border-[var(--border)] ${m.id === method ? "font-semibold" : ""}`}><td className="px-3 py-1">{m.label}</td><td className="px-3">{usd(x.soldBasis)}</td><td className="px-3">{usd(proceeds - x.soldBasis)}</td></tr>; })}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs subtle">Your broker&apos;s method on file decides what is reported on Form 1099-B; average cost is generally allowed for mutual-fund and DRIP shares. This calculator doesn&apos;t apply wash-sale adjustments.</p>
      </div>}
    </div>
  );
}
