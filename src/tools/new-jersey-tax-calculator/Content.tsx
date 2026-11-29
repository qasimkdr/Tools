import Link from "next/link";

/** Brief + competitor findings: docs/research/new-jersey-tax-calculator.md · research/new-jersey-tax-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the New Jersey tax calculator</h2>
      <ol>
        <li>Pick your filing status and enter your yearly gross wages, any other NJ-taxable income (interest, business, rental), and your 401(k) and 403(b)/457 contributions. Only 401(k) deferrals are excluded from NJ income.</li>
        <li>Add your exemptions: people 65 or older, blind or disabled, veterans, dependents and dependents in college.</li>
        <li>Enter property tax paid on your home, or the rent you paid if you rent, and your federal EITC if you get one. Then read your NJ tax, the bracket-by-bracket working, NJ payroll deductions and, if you like, federal tax, FICA and take-home pay per paycheck.</li>
      </ol>

      <h2 id="formula">How New Jersey income tax is calculated</h2>
      <div className="formula">NJ taxable income = NJ gross income − exemptions − property tax deduction − other NJ deductions<br />NJ tax = Σ (income inside each bracket × that bracket&apos;s rate) · no tax if gross income ≤ $10,000 (single/separate) or $20,000 (joint/HOH)</div>
      <p>Unlike the federal return, New Jersey has no standard deduction and taxes income from the first dollar once you are over the filing threshold. Each rate applies only to the slice of income inside its bracket.</p>

      <h2 id="brackets">New Jersey tax rates by filing status</h2>
      <table>
        <thead><tr><th>Rate</th><th>Single / separate</th><th>Joint / HOH / surviving spouse</th></tr></thead>
        <tbody>
          <tr><td>1.4%</td><td>$0 – $20,000</td><td>$0 – $20,000</td></tr>
          <tr><td>1.75%</td><td>$20,000 – $35,000</td><td>$20,000 – $50,000</td></tr>
          <tr><td>2.45%</td><td>–</td><td>$50,000 – $70,000</td></tr>
          <tr><td>3.5%</td><td>$35,000 – $40,000</td><td>$70,000 – $80,000</td></tr>
          <tr><td>5.525%</td><td>$40,000 – $75,000</td><td>$80,000 – $150,000</td></tr>
          <tr><td>6.37%</td><td>$75,000 – $500,000</td><td>$150,000 – $500,000</td></tr>
          <tr><td>8.97%</td><td>$500,000 – $1 million</td><td>$500,000 – $1 million</td></tr>
          <tr><td>10.75%</td><td>Over $1 million</td><td>Over $1 million</td></tr>
        </tbody>
      </table>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Single, $75,000:</strong> taxable = $75,000 − $1,000 = $74,000. Tax = $20,000 × 1.4% ($280) + $15,000 × 1.75% ($262.50) + $5,000 × 3.5% ($175) + $34,000 × 5.525% ($1,878.50) = <strong>$2,596</strong>.</li>
        <li><strong>Married filing jointly, $120,000, two children:</strong> exemptions $1,000 + $1,000 + 2 × $1,500 = $5,000, taxable $115,000. Tax = $280 + $525 + $490 + $350 + $35,000 × 5.525% ($1,933.75) = <strong>$3,578.75</strong>.</li>
        <li><strong>Same couple with $9,000 of property tax:</strong> taxable $106,000, tax <strong>$3,081.50</strong>, a saving of $497.25.</li>
      </ul>

      <h2 id="exemptions">Exemptions and deductions at a glance</h2>
      <ul>
        <li><strong>Regular:</strong> $1,000 for you, and $1,000 for a spouse or civil union partner on a joint return.</li>
        <li><strong>Age 65+ and blind/disabled:</strong> an extra $1,000 each, per qualifying person.</li>
        <li><strong>Veterans:</strong> $6,000 for an honorably discharged veteran (and a qualifying spouse on a joint return).</li>
        <li><strong>Dependents:</strong> $1,500 each, plus $1,000 for each full-time college student under 22 whose costs you paid at least half of.</li>
        <li><strong>Property tax:</strong> up to $15,000 of property tax on your main home, or 18% of rent for tenants.</li>
      </ul>

      <h2 id="payroll">New Jersey payroll deductions (2026)</h2>
      <table>
        <thead><tr><th>Deduction</th><th>Employee rate</th><th>On wages up to</th></tr></thead>
        <tbody>
          <tr><td>Temporary Disability Insurance (TDI)</td><td>0.19%</td><td>$171,100 (max $325.09)</td></tr>
          <tr><td>Family Leave Insurance (FLI)</td><td>0.23%</td><td>$171,100 (max $393.53)</td></tr>
          <tr><td>Unemployment + workforce funds</td><td>0.425%</td><td>$44,800 (max $190.40)</td></tr>
        </tbody>
      </table>

      <h2 id="not-included">What this estimate leaves out</h2>
      <ul>
        <li>The NJ Child Tax Credit and the credit for taxes paid to other states (common for people who work in New York or Pennsylvania). The NJ Earned Income Tax Credit is included if you enter your federal EITC.</li>
        <li>Retirement income exclusions for older residents, and pre-tax health premiums.</li>
        <li>The federal part assumes wages only and the 2026 standard deduction. For withholding per paycheck, use the <Link href="/paycheck-calculator/">paycheck calculator</Link>.</li>
      </ul>
      <p>See your full federal picture with the <Link href="/income-tax-calculator/">federal income tax calculator</Link>, check eligibility limits with the <Link href="/modified-adjusted-gross-income-calculator/">MAGI calculator</Link>, plan business taxes with the <Link href="/llc-tax-calculator/">LLC tax calculator</Link>, or price extra hours with the <Link href="/overtime-calculator/">overtime calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
