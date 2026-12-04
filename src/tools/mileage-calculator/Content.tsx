import Link from "next/link";

/** Brief + competitor findings: docs/research/mileage-calculator.md · research/mileage-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the mileage calculator</h2>
      <ol>
        <li>Pick the purpose: business, medical, charity, military move, or your employer&apos;s custom rate.</li>
        <li><strong>Mileage amount:</strong> choose the IRS rate period, then enter the one-way miles (or odometer start and end), tick round trip and set the number of trips. Add tolls and parking, and fuel economy and gas price to compare with your fuel cost.</li>
        <li><strong>Trip log:</strong> enter each trip&apos;s date and miles; each trip gets the rate in force on its date. Download the log as a CSV.</li>
      </ol>

      <h2 id="formula">Mileage formula</h2>
      <div className="formula">Miles = one-way miles × (2 if round trip) × number of trips<br />Amount = miles × rate per mile (+ business tolls and parking)<br />Fuel cost = miles ÷ mpg × price per gallon</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Business, second half of 2026:</strong> 25 miles each way, 10 round trips = 500 miles × $0.76 = <strong>$380.00</strong>.</li>
        <li><strong>Split year:</strong> an 80-mile round trip on June 15 (72.5¢) = $58.00 and the same trip on July 20 (76¢) = $60.80.</li>
        <li><strong>Medical:</strong> 12 miles on August 3, 2026 at 23.5¢ = <strong>$2.82</strong>.</li>
      </ul>

      <h2 id="rates-2026">2026 IRS mileage rates</h2>
      <table>
        <thead><tr><th>Purpose</th><th>Jan 1 – Jun 30</th><th>Jul 1 – Dec 31</th></tr></thead>
        <tbody>
          <tr><td>Business</td><td>72.5¢</td><td>76¢</td></tr>
          <tr><td>Medical / military moving</td><td>20.5¢</td><td>23.5¢</td></tr>
          <tr><td>Charity</td><td>14¢</td><td>14¢</td></tr>
        </tbody>
      </table>

      <h2 id="rules">What counts</h2>
      <ul>
        <li><strong>Business:</strong> client visits, trips between work locations, errands for your business. Not your regular commute.</li>
        <li><strong>Medical:</strong> trips for medical care, deductible only as part of itemized medical expenses above 7.5% of AGI.</li>
        <li><strong>Charity:</strong> driving while volunteering for a qualified charity; the 14¢ rate is fixed by law.</li>
        <li><strong>Moving:</strong> only active-duty military moving under orders, since 2018.</li>
      </ul>
      <p>Self-employed? Mileage lowers your business profit; see the effect with the <Link href="/llc-tax-calculator/">LLC tax calculator</Link> and the <Link href="/income-tax-calculator/">income tax calculator</Link>. Plan drive times with the <Link href="/speed-calculator/">speed calculator</Link>, or check pay with the <Link href="/paycheck-calculator/">paycheck calculator</Link> and the <Link href="/overtime-calculator/">overtime calculator</Link>. More <Link href="/category/finance/">finance calculators</Link>.</p>
    </>
  );
}
