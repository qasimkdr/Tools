import Link from "next/link";

/** Brief + competitor findings: docs/research/basis-calculator.md · research/basis-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the cost basis calculator</h2>
      <ol>
        <li>Enter each purchase (date, shares, price per share and fees). Add reinvested dividends as purchases too.</li>
        <li>If the stock has split since you bought it, enter the split ratio (2 for 2-for-1).</li>
        <li>Enter the shares you sold, the sale price, fees and date, and pick FIFO, LIFO, highest cost or average cost. Read your basis, gain or loss (split into short- and long-term) and compare all methods.</li>
      </ol>

      <h2 id="formula">Cost basis formulas</h2>
      <div className="formula">Lot basis = shares × price + fees · total basis = Σ lot basis · average cost = total basis ÷ shares<br />Gain or loss = (shares sold × sale price − sale fees) − basis of the shares sold<br />Split ratio s: shares × s, price ÷ s (total basis unchanged) · long-term = held more than 1 year</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>Purchases: 100 @ $20 + $5 = $2,005; 50 @ $30 + $5 = $1,505; 50 @ $25 = $1,250. Total <strong>$4,760</strong> for 200 shares, average <strong>$23.80</strong>.</li>
        <li>Sell 120 @ $35 with a $5 fee: proceeds $4,195.</li>
        <li><strong>FIFO:</strong> 100 shares ($2,005) + 20 shares of the second lot (20 × $30.10 = $602) = $2,607 → gain <strong>$1,588</strong>.</li>
        <li><strong>Average cost:</strong> 120 × $23.80 = $2,856 → gain $1,339. <strong>Highest cost / LIFO:</strong> $3,156 → gain $1,039.</li>
      </ul>

      <h2 id="methods">Cost basis methods compared</h2>
      <table>
        <thead><tr><th>Method</th><th>Shares treated as sold</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td>FIFO</td><td>Oldest first</td><td>IRS default if shares aren&apos;t identified</td></tr>
          <tr><td>LIFO</td><td>Newest first</td><td>Specific identification with your broker</td></tr>
          <tr><td>Highest cost</td><td>Most expensive first</td><td>Minimizing gains (specific identification)</td></tr>
          <tr><td>Average cost</td><td>All at the average price</td><td>Mutual funds and DRIP shares</td></tr>
        </tbody>
      </table>

      <h2 id="records">Keeping good records</h2>
      <ul>
        <li>Keep trade confirmations and statements showing dates, shares, prices and fees for every purchase, including dividend reinvestments.</li>
        <li>Shares bought since 2011 (stocks) or 2012 (funds) are generally &quot;covered&quot;, so brokers report their basis; older shares may need your own records.</li>
        <li>Choose your method with your broker before you sell; it can&apos;t usually be changed after the trade settles.</li>
      </ul>
      <p>Estimate the tax on your gain with the <Link href="/income-tax-calculator/">income tax calculator</Link>, check income limits with the <Link href="/modified-adjusted-gross-income-calculator/">MAGI calculator</Link>, plan retirement saving with the <Link href="/401k-calculator/">401(k) calculator</Link>, or convert yield changes with the <Link href="/basis-point-calculator/">basis point calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
