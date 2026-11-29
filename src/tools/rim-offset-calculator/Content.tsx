import Link from "next/link";

/** Brief + competitor findings: docs/research/rim-offset-calculator.md · research/rim-offset-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the rim offset calculator</h2>
      <ol>
        <li>Enter your current wheel&apos;s width (inches) and offset (ET, mm), then the new wheel&apos;s width, offset and any spacer.</li>
        <li>Read how far the outer edge (poke) and inner edge (toward the suspension) move, the backspacing and front spacing of both wheels, and the top-view diagram.</li>
        <li>Switch to <strong>Offset ↔ backspacing</strong> to convert one wheel&apos;s numbers either way.</li>
      </ol>

      <h2 id="formula">Offset and backspacing formulas</h2>
      <div className="formula">Overall width = rim width + 1 in (two 0.5 in flanges)<br />Backspacing = overall width ÷ 2 + offset ÷ 25.4 · front spacing = overall width − backspacing<br />Offset (mm) = (backspacing − overall width ÷ 2) × 25.4 · spacer: effective offset = ET − spacer</div>
      <p>Some calculators skip the 1-inch flange allowance; that changes backspacing by 0.5 in (12.7 mm), so check which convention a wheel maker&apos;s chart uses.</p>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>8 in ET0:</strong> backspacing = 9 ÷ 2 + 0 = <strong>4.5 in</strong>; front spacing 4.5 in.</li>
        <li><strong>8 in, 5.5 in backspacing:</strong> offset = (5.5 − 4.5) × 25.4 = <strong>+25.4 mm</strong>.</li>
        <li><strong>8 in ET35 → 9 in ET20:</strong> backspacing 5.878 → 5.787 in (inner edge 2.3 mm further from the suspension); front spacing 3.122 → 4.213 in (<strong>27.7 mm more poke</strong>).</li>
        <li><strong>Spacer:</strong> 8 in ET35 with a 15 mm spacer moves both edges 15 mm out (effective ET20).</li>
      </ul>

      <h2 id="positive-negative">Positive, zero and negative offset</h2>
      <table>
        <thead><tr><th>Offset</th><th>Mounting face</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td>Positive (+)</td><td>Toward the outside of the wheel</td><td>Most front-wheel-drive and modern cars</td></tr>
          <tr><td>Zero (0)</td><td>On the centerline</td><td>Some older vehicles and trucks</td></tr>
          <tr><td>Negative (−)</td><td>Toward the inside; wheel pushed out</td><td>Lifted trucks, deep-dish styles</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Fitment tips</h2>
      <ul>
        <li>Measure your current clearance to the strut and fender before buying, and compare it with the calculator&apos;s changes.</li>
        <li>Big offset changes also change steering feel and load on wheel bearings; staying close to the factory offset is the safest choice.</li>
        <li>Tire width, sidewall bulge and suspension travel all affect clearance beyond the rim itself.</li>
      </ul>
      <p>Check overall tire diameter and speedometer error with the <Link href="/tire-size-calculator/">tire size calculator</Link>, convert lug nut torque with the <Link href="/nm-to-ft-lb/">Nm to ft-lb converter</Link>, or estimate performance with the <Link href="/horsepower-calculator/">horsepower calculator</Link> and <Link href="/quarter-mile-calculator/">quarter mile calculator</Link>. More <Link href="/category/science/">science and engineering calculators</Link>.</p>
    </>
  );
}
