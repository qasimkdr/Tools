import Link from "next/link";

/** Brief + competitor findings: docs/research/gear-ratio-calculator.md · research/gear-ratio-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the gear ratio calculator</h2>
      <ol>
        <li><strong>Gear ratio from teeth:</strong> enter the driver and driven teeth for up to three stages, and optionally the input speed and torque.</li>
        <li><strong>Vehicle RPM &amp; speed:</strong> choose what to solve for (engine RPM, road speed or axle ratio), then enter the tire diameter or tire size, transmission gear ratio and the other values.</li>
        <li>Add all your transmission&apos;s gear ratios (from its spec sheet) to see RPM in every gear and, with a redline, the top speed in each gear.</li>
      </ol>

      <h2 id="formula">Gear ratio formulas</h2>
      <div className="formula">Gear ratio = driven teeth ÷ driver teeth · compound ratio = stage 1 × stage 2 × …<br />Output RPM = input RPM ÷ ratio · output torque ≈ input torque × ratio<br />Engine RPM = mph × axle × gear × 336.13 ÷ tire diameter (in) · mph = RPM × tire ÷ (axle × gear × 336.13)</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Teeth:</strong> 12 → 36 = <strong>3:1</strong>; 1,500 RPM in → 500 RPM out.</li>
        <li><strong>Compound:</strong> 12 → 36 then 10 → 40 = 3 × 4 = <strong>12:1</strong>.</li>
        <li><strong>Engine RPM:</strong> 60 mph, 3.73 axle, 1.00 gear, 28 in tire: 60 × 3.73 × 1 × 336.13 ÷ 28 = <strong>2,687 RPM</strong>.</li>
        <li><strong>Speed:</strong> 3,000 RPM, same setup: 3,000 × 28 ÷ (3.73 × 336.13) = <strong>67.0 mph</strong>.</li>
        <li><strong>Re-gearing:</strong> 2,000 RPM at 65 mph in a 0.63 overdrive on 31 in tires needs a 2,000 × 31 ÷ (65 × 0.63 × 336.13) = <strong>4.50</strong> axle.</li>
      </ul>

      <h2 id="ring-pinion">How to find your ring and pinion (axle) ratio</h2>
      <p>The axle or final-drive ratio is the ring gear&apos;s teeth divided by the pinion gear&apos;s teeth: a 41-tooth ring with an 11-tooth pinion is 41 ÷ 11 = 3.73. It&apos;s often stamped on a tag on the differential cover or listed in the vehicle&apos;s build sheet. Counting the ring and pinion teeth with the cover off gives the exact figure.</p>

      <h2 id="axle-ratios">Common axle ratios and what they do</h2>
      <table>
        <thead><tr><th>Axle ratio</th><th>Character</th></tr></thead>
        <tbody>
          <tr><td>Lower number (e.g. 3.08, 3.23)</td><td>Lower highway RPM, better cruising economy, slower acceleration</td></tr>
          <tr><td>Middle (e.g. 3.55, 3.73)</td><td>Balance of acceleration and cruising</td></tr>
          <tr><td>Higher number (e.g. 4.10, 4.56)</td><td>Quicker acceleration, more towing pull, higher highway RPM; often used with bigger tires</td></tr>
        </tbody>
      </table>
      <p>Find a new tire&apos;s exact diameter with the <Link href="/tire-size-calculator/">tire size calculator</Link>, turn torque and RPM into power with the <Link href="/horsepower-calculator/">horsepower calculator</Link>, convert torque units with the <Link href="/nm-to-ft-lb/">Nm to ft-lb converter</Link>, estimate times with the <Link href="/quarter-mile-calculator/">quarter mile calculator</Link>, or simplify any ratio with the <Link href="/ratio-calculator/">ratio calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
