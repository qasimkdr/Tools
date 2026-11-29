import Link from "next/link";

/** Brief + competitor findings: docs/research/pension-calculator.md · research/pension-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the pension calculator</h2>
      <ol>
        <li>Enter your plan&apos;s formula inputs: final average salary, years of service, the multiplier and any early-retirement reduction (all in your plan&apos;s handbook or annual statement).</li>
        <li>Enter the age payments start, how many years to plan for, any cost-of-living increase and a discount rate for today&apos;s value.</li>
        <li>Optionally enter a lump-sum offer to see the return you&apos;d need on it to match the pension.</li>
      </ol>

      <h2 id="formula">Pension formulas</h2>
      <div className="formula">Annual pension = years of service × multiplier × final average salary × (1 − early reduction)<br />Replacement rate = years × multiplier · payment in year t = pension × (1 + COLA)<sup>t−1</sup><br />Value today = Σ payment<sub>t</sub> ÷ (1 + r)<sup>t−1</sup> (payments at the start of each year)</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>30 years × 2% × $75,000 = <strong>$45,000 a year</strong> ($3,750 a month), a 60% replacement rate.</li>
        <li>With a 2% COLA over 25 years, payments total about <strong>$1,441,363</strong>.</li>
        <li>Discounted at 5%, that stream is worth about <strong>$811,951</strong> today. A $700,000 lump-sum offer would need to earn about 6.55% a year to pay the same income for 25 years.</li>
      </ul>

      <h2 id="multipliers">Annual pension by multiplier ($75,000 salary, 30 years)</h2>
      <table>
        <thead><tr><th>Multiplier</th><th>Replacement</th><th>Annual pension</th></tr></thead>
        <tbody>
          <tr><td>1.5%</td><td>45%</td><td>$33,750</td></tr>
          <tr><td>2.0%</td><td>60%</td><td>$45,000</td></tr>
          <tr><td>2.5%</td><td>75%</td><td>$56,250</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Planning tips</h2>
      <ul>
        <li>Ask your plan for an official benefit estimate before deciding when to retire.</li>
        <li>Check survivor options: a joint-and-survivor pension pays less per month but continues to a spouse.</li>
        <li>Plan for inflation if your pension has no COLA; its buying power falls every year.</li>
      </ul>
      <p>Add other savings with the <Link href="/401k-calculator/">401(k) calculator</Link>, see how long savings last with the <Link href="/how-long-will-retirement-savings-last-calculator/">retirement savings calculator</Link>, check required withdrawals with the <Link href="/rmd-calculator/">RMD calculator</Link>, compare income streams with the <Link href="/npv-calculator/">NPV calculator</Link>, or estimate tax with the <Link href="/income-tax-calculator/">income tax calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
