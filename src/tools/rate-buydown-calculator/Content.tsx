import Link from "next/link";

/** Brief + competitor findings: docs/research/rate-buydown-calculator.md · research/rate-buydown-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the rate buydown calculator</h2>
      <ol>
        <li>Choose <strong>Temporary</strong> for a 2-1, 3-2-1, 1-1, 1-0 or custom buydown, or <strong>Permanent</strong> for discount points.</li>
        <li>Enter the loan amount, the note rate (the loan&apos;s full rate) and the term. Add the home price to see the cost as a share of the price.</li>
        <li>For points, enter how many points, the lower rate your lender quotes for them and how long you expect to keep the loan.</li>
      </ol>

      <h2 id="formula">Buydown formulas</h2>
      <div className="formula">Monthly payment M = L × i ÷ (1 − (1 + i)<sup>−n</sup>), i = rate ÷ 12, n = months<br />Temporary buydown cost = Σ (M at note rate − M at reduced rate) × 12, one term per buydown year<br />Points cost = points% × loan · break-even months = points cost ÷ monthly saving</div>

      <h2 id="example">Worked example: $400,000 at 7% for 30 years</h2>
      <table>
        <thead><tr><th>Buydown</th><th>Year 1 payment</th><th>Cost</th></tr></thead>
        <tbody>
          <tr><td>None</td><td>$2,661.21</td><td>$0</td></tr>
          <tr><td>1-0</td><td>$2,398.20</td><td>$3,156</td></tr>
          <tr><td>1-1</td><td>$2,398.20</td><td>$6,312</td></tr>
          <tr><td>2-1</td><td>$2,147.29</td><td>$9,323</td></tr>
          <tr><td>3-2-1</td><td>$1,909.66</td><td>$18,342</td></tr>
        </tbody>
      </table>
      <ul>
        <li><strong>2-1:</strong> year 1 at 5% saves $513.92 a month ($6,167.08), year 2 at 6% saves $263.01 a month ($3,156.09): total <strong>$9,323</strong>.</li>
        <li><strong>Points:</strong> 2 points ($8,000) for 6.5% save $132.94 a month, breaking even after about <strong>60 months</strong>. Kept 7 years, you&apos;re about $3,167 ahead; kept 3 years, about $3,214 behind.</li>
      </ul>

      <h2 id="temporary-vs-permanent">Temporary vs permanent buydowns</h2>
      <table>
        <thead><tr><th></th><th>Temporary</th><th>Permanent (points)</th></tr></thead>
        <tbody>
          <tr><td>Rate</td><td>Lower for 1–3 years, then the note rate</td><td>Lower for the whole loan</td></tr>
          <tr><td>Usually paid by</td><td>Seller or builder (concession)</td><td>Buyer at closing</td></tr>
          <tr><td>You qualify at</td><td>The full note rate</td><td>The lower rate</td></tr>
          <tr><td>Best when</td><td>You expect income to rise or to refinance</td><td>You&apos;ll keep the loan past break-even</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Before you agree to a buydown</h2>
      <ul>
        <li>Budget for the full payment: it arrives in year 2, 3 or 4 whether rates fall or not.</li>
        <li>Ask whether unused buydown funds are credited to you if you refinance or sell early; your agreement decides.</li>
        <li>Compare a seller-paid buydown with the same money as a price cut or a permanent rate cut.</li>
        <li>Lenders price points differently, so compare Loan Estimates on the same day.</li>
      </ul>
      <p>See your full payment with the <Link href="/mortgage-calculator/">mortgage calculator</Link>, compare loan quotes with the <Link href="/apr-calculator/">APR calculator</Link> and the <Link href="/interest-rate-calculator/">interest rate calculator</Link>, check any loan with the <Link href="/payment-calculator/">payment calculator</Link>, convert rate changes with the <Link href="/basis-point-calculator/">basis point calculator</Link>, or model owner financing with the <Link href="/seller-financing-calculator/">seller financing calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
