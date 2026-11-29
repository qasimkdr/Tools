import Link from "next/link";

/** Brief + competitor findings: docs/research/roth-ira-calculator.md · research/roth-ira-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the Roth IRA calculator</h2>
      <ol>
        <li>Enter your filing status, modified AGI and taxable compensation to see your 2026 contribution limit and whether it&apos;s reduced. Add any traditional IRA contributions, since they share the limit.</li>
        <li>Enter your age, retirement age, current balance, yearly contribution (it starts at your limit), expected return and how much you&apos;ll raise contributions each year.</li>
        <li>Read your balance at retirement, how much is tax-free growth, and how a taxable account would compare, with a year-by-year table.</li>
      </ol>

      <h2 id="formula">Roth IRA formulas</h2>
      <div className="formula">Limit = min($7,500 + $1,100 if 50+, compensation) · reduced: limit × (1 − (MAGI − lower) ÷ range), rounded up to $10, minimum $200<br />Balance each year = (previous balance + contribution) × (1 + return)<br />Taxable comparison: (previous + contribution) × (1 + return × (1 − tax rate))</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Single, MAGI $90,000:</strong> below $153,000, so the full <strong>$7,500</strong>.</li>
        <li><strong>Single, MAGI $160,000:</strong> (160,000 − 153,000) ÷ 15,000 = 0.4667 → $7,500 × 0.5333 = <strong>$4,000</strong>.</li>
        <li><strong>Joint, age 52, MAGI $250,000:</strong> 0.8 through the $10,000 range → $8,600 × 0.2 = <strong>$1,720</strong>.</li>
        <li><strong>Growth:</strong> $7,500 a year from 30 to 65 (35 years) at 7% → <strong>$1,109,351</strong>, from $262,500 of contributions; a taxable account with returns taxed at 22% each year reaches about $786,306.</li>
      </ul>

      <h2 id="tips">Tips for getting the most from a Roth IRA</h2>
      <ul>
        <li><strong>Start early:</strong> the earliest contributions have the longest time to compound tax-free.</li>
        <li><strong>Use the full deadline:</strong> you can contribute for a tax year until that year&apos;s filing deadline, so last-minute contributions still count.</li>
        <li><strong>Check MAGI near the limits:</strong> a raise or bonus can push you into the phase-out; contributing late in the year, once income is known, avoids excess contributions.</li>
        <li><strong>Invest the money:</strong> contributions sitting in cash inside the account don&apos;t grow much; choose investments that fit your timeline.</li>
      </ul>

      <h2 id="rules">Roth IRA rules at a glance</h2>
      <table>
        <thead><tr><th>Rule</th><th>2026</th></tr></thead>
        <tbody>
          <tr><td>Contribution limit</td><td>$7,500 ($8,600 at 50+)</td></tr>
          <tr><td>Single / HOH phase-out</td><td>$153,000–$168,000 MAGI</td></tr>
          <tr><td>Married filing jointly phase-out</td><td>$242,000–$252,000 MAGI</td></tr>
          <tr><td>Deadline</td><td>Tax-filing deadline for the year (no extensions for contributions)</td></tr>
          <tr><td>Tax-free withdrawals</td><td>Age 59½+ and account open 5+ years</td></tr>
        </tbody>
      </table>
      <p>Find your MAGI with the <Link href="/modified-adjusted-gross-income-calculator/">MAGI calculator</Link>, plan workplace saving with the <Link href="/401k-calculator/">401(k) calculator</Link>, see how long savings will last with the <Link href="/how-long-will-retirement-savings-last-calculator/">retirement savings calculator</Link>, check required withdrawals from traditional accounts with the <Link href="/rmd-calculator/">RMD calculator</Link>, or compare plain compound interest with the <Link href="/interest-calculator/">interest calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
