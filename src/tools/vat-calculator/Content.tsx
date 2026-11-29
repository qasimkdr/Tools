import Link from "next/link";

/** Brief + competitor findings: docs/research/vat-calculator.md · research/vat-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="what-is-vat">What is VAT?</h2>
      <p>Value-added tax (VAT) is a consumption tax charged at each stage of the supply chain. Registered businesses add VAT to their sales and reclaim the VAT they pay on purchases, so the tax is ultimately paid by the final consumer. Prices to consumers are usually shown including VAT.</p>

      <h2 id="example-chain">Simplified example of how VAT works (20%)</h2>
      <table>
        <thead><tr><th>Stage</th><th>Sells for (net + VAT)</th><th>VAT paid to tax office</th></tr></thead>
        <tbody>
          <tr><td>Maker sells to shop</td><td>£50 + £10</td><td>£10</td></tr>
          <tr><td>Shop sells to customer</td><td>£100 + £20</td><td>£20 − £10 reclaimed = £10</td></tr>
          <tr><td>Total</td><td>Customer pays £120</td><td>£20, all of it from the customer</td></tr>
        </tbody>
      </table>

      <h2 id="how-to-use">How to use the VAT calculator</h2>
      <ol>
        <li>Pick <strong>Add VAT</strong> for a price before VAT, or <strong>Remove VAT</strong> for a price that already includes it.</li>
        <li>Choose a country to load its standard rate (tap a reduced rate if it applies) or type any rate, and set your currency symbol.</li>
        <li>Use <strong>Find the rate</strong> when you know the net and gross amounts, or <strong>Invoice items</strong> to add VAT to several lines at once.</li>
      </ol>

      <h2 id="formula">VAT formulas</h2>
      <div className="formula">Add VAT: VAT = net × rate ÷ 100 · gross = net × (1 + rate ÷ 100)<br />Remove VAT: net = gross ÷ (1 + rate ÷ 100) · VAT = gross × rate ÷ (100 + rate)<br />Rate = (gross ÷ net − 1) × 100</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Add 20%:</strong> £100 → VAT £20, gross <strong>£120</strong>.</li>
        <li><strong>Remove 20%:</strong> £100 gross → net £100 ÷ 1.2 = <strong>£83.33</strong>, VAT £16.67.</li>
        <li><strong>Germany 19%:</strong> €250 net → VAT €47.50, gross <strong>€297.50</strong>.</li>
        <li><strong>Invoice:</strong> 2 × £50 + 1 × £30 = £130 net, VAT £26, total <strong>£156</strong>.</li>
      </ul>

      <h2 id="quick">Quick reference at 20%</h2>
      <table>
        <thead><tr><th>Net</th><th>VAT</th><th>Gross</th></tr></thead>
        <tbody>
          <tr><td>£10</td><td>£2</td><td>£12</td></tr>
          <tr><td>£50</td><td>£10</td><td>£60</td></tr>
          <tr><td>£100</td><td>£20</td><td>£120</td></tr>
          <tr><td>£500</td><td>£100</td><td>£600</td></tr>
          <tr><td>£1,000</td><td>£200</td><td>£1,200</td></tr>
        </tbody>
      </table>

      <h2 id="tips">VAT tips for small businesses</h2>
      <ul>
        <li>Show prices including VAT to consumers; business customers usually think in net prices.</li>
        <li>Keep VAT invoices with the net amount, rate and VAT for each rate band.</li>
        <li>Check the exact rate for each product: the same item can be zero-rated, reduced-rated or standard-rated depending on how it&apos;s sold.</li>
      </ul>
      <p>Work out any percentage with the <Link href="/percent-calculator/">percent calculator</Link>, price products with the <Link href="/markup-calculator/">markup calculator</Link>, check sale prices with the <Link href="/discount-calculator/">discount calculator</Link>, or estimate income tax with the <Link href="/income-tax-calculator/">income tax calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
