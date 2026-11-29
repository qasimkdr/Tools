import Link from "next/link";

/** Brief + competitor findings: docs/research/prop-slip-calculator.md · research/prop-slip-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the prop slip calculator</h2>
      <ol>
        <li>Choose what to calculate: slip from a measured speed, expected speed at a slip percentage, or the pitch needed for a target speed.</li>
        <li>Enter propeller pitch, engine RPM and the lower-unit gear ratio, plus actual or target speed (GPS speed is the most reliable) or the slip you expect.</li>
        <li>Pick mph, km/h or knots and read the result, the theoretical speed, the propeller RPM and a table of speeds for nearby pitches.</li>
      </ol>

      <h2 id="formula">Prop slip formulas</h2>
      <div className="formula">Theoretical speed (mph) = pitch × engine RPM ÷ (gear ratio × 1,056) · km/h: ÷ 656.2 · knots: ÷ 1,215.2<br />Slip % = (theoretical − actual) ÷ theoretical × 100<br />Pitch needed = speed × gear ratio × 1,056 ÷ (RPM × (1 − slip))</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Slip:</strong> 24 in pitch, 6,000 RPM, 2:1 → theoretical 24 × 6,000 ÷ 2,112 = 68.18 mph. At 60 mph actual, slip = 8.18 ÷ 68.18 = <strong>12%</strong>.</li>
        <li><strong>Expected speed:</strong> 21 in pitch, 5,500 RPM, 1.86:1, 10% slip → 58.8 × 0.9 = <strong>52.9 mph</strong>.</li>
        <li><strong>Pitch:</strong> 45 mph target at 5,800 RPM, 2:1, 12% slip → 45 × 2 × 1,056 ÷ (5,800 × 0.88) = <strong>18.6 in</strong>, so try a 19 in prop.</li>
      </ul>

      <h2 id="causes">What raises prop slip</h2>
      <table>
        <thead><tr><th>Cause</th><th>What to check</th></tr></thead>
        <tbody>
          <tr><td>Damaged or worn prop</td><td>Bent, chipped or cupped blades</td></tr>
          <tr><td>Wrong pitch or diameter</td><td>Engine RPM at wide-open throttle vs its rated range</td></tr>
          <tr><td>Engine height or trim</td><td>Prop ventilating or blowing out in turns</td></tr>
          <tr><td>Heavy load or hull growth</td><td>Weight, water in the hull, a dirty bottom</td></tr>
          <tr><td>Rough water or wind</td><td>Measure slip in calm conditions, both directions, and average</td></tr>
          <tr><td>Wrong readings</td><td>Tachometer accuracy, GPS vs speedometer</td></tr>
        </tbody>
      </table>
      <p>Work out vehicle gearing with the <Link href="/gear-ratio-calculator/">gear ratio calculator</Link>, engine power with the <Link href="/horsepower-calculator/">horsepower calculator</Link>, trip times with the <Link href="/speed-calculator/">speed calculator</Link>, or percentage changes with the <Link href="/percent-calculator/">percent calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
