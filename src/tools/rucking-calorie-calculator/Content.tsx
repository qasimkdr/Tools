import Link from "next/link";

/** Brief + competitor findings: docs/research/rucking-calorie-calculator.md · research/rucking-calorie-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the rucking calorie calculator</h2>
      <ol>
        <li>Choose Imperial or Metric units, then enter your body weight and the weight of your pack (water, plates and the bag itself).</li>
        <li>Enter your walking speed, or your pace in minutes per mile (km), and the uphill grade (0% for flat ground, or your treadmill incline).</li>
        <li>Pick the terrain, then enter how long or how far you&apos;ll ruck. In distance mode you can enter the route&apos;s elevation gain instead of a grade: 400 ft over 4 miles is an average grade of 1.9%.</li>
        <li>Read total calories, calories per hour and per mile, how much extra the pack adds, and a weekly total for your planned number of rucks.</li>
      </ol>

      <h2 id="formula">The Pandolf equation</h2>
      <div className="formula">M = 1.5 × W + 2.0 × (W + L) × (L ÷ W)² + η × (W + L) × (1.5 × V² + 0.35 × V × G)<br />kcal per hour = M (watts) × 0.86 · total kcal = kcal per hour × hours</div>
      <p>W is body mass (kg), L is the load (kg), V is walking speed (m/s; 1 mph = 0.447 m/s), G is the uphill grade (%) and η is the terrain factor. The three parts are the cost of standing, the extra cost of holding the load, and the cost of moving yourself and the load forward.</p>

      <h2 id="terrain">Terrain factors</h2>
      <table>
        <thead><tr><th>Surface</th><th>Terrain factor (η)</th></tr></thead>
        <tbody>
          <tr><td>Paved road or treadmill</td><td>1.0</td></tr>
          <tr><td>Dirt road</td><td>1.1</td></tr>
          <tr><td>Light brush</td><td>1.2</td></tr>
          <tr><td>Heavy brush</td><td>1.5</td></tr>
          <tr><td>Loose sand</td><td>2.1</td></tr>
        </tbody>
      </table>
      <p>The terrain factor multiplies only the walking part of the equation, so sand roughly doubles the cost of each step compared with pavement.</p>

      <h2 id="example">Worked example</h2>
      <p>A 180-lb (81.6 kg) person carries 30 lb (13.6 kg) at 3 mph (1.341 m/s) on pavement for 1 hour:</p>
      <ul>
        <li>Standing: 1.5 × 81.6 = 122.5 W</li>
        <li>Load: 2.0 × 95.3 × (13.6 ÷ 81.6)² = 5.3 W</li>
        <li>Walking: 1.0 × 95.3 × (1.5 × 1.341²) = 257.0 W</li>
        <li>Total: 122.5 + 5.3 + 257.0 = 384.8 W × 0.86 = <strong>331 kcal per hour</strong></li>
        <li>Without the pack the same walk is 342.7 W, or 295 kcal per hour, so the pack adds about 36 kcal (12%). On a 6% grade the loaded walk jumps to 561 kcal per hour.</li>
      </ul>

      <h2 id="burn-more">How to burn more calories rucking</h2>
      <ul>
        <li><strong>Add hills before weight.</strong> A 6% grade raises the hourly burn far more than another 10 lb, with less strain on your back.</li>
        <li><strong>Pick softer ground.</strong> Trails, grass and sand raise the terrain factor.</li>
        <li><strong>Walk a little faster.</strong> Speed enters the equation squared; stay at a walk (under about 4.5 mph) rather than jogging with weight.</li>
        <li><strong>Go longer.</strong> Total burn scales directly with time, and longer rucks at a steady pace are easier to recover from.</li>
      </ul>

      <h2 id="limits">Limits of the estimate</h2>
      <ul>
        <li>The result is gross energy use, including what you&apos;d burn at rest. Subtract about 1 kcal per kg per hour for the net exercise cost.</li>
        <li>Research shows the equation underestimates heavy loads and faster speeds, and it wasn&apos;t built for downhill walking or running.</li>
        <li>Fitness, walking technique, heat and cold all change real-world burn. If you have back, joint or heart problems, ask a doctor before carrying heavy loads.</li>
      </ul>
      <p>Turn your route into steps with the <Link href="/steps-to-miles-calculator/">steps to miles calculator</Link>, add the result to your resting burn from the <Link href="/bmr-calculator/">BMR calculator</Link>, find your training zones with the <Link href="/target-heart-rate-calculator/">target heart rate calculator</Link>, or set daily targets with the <Link href="/macro-calculator/">macro calculator</Link>. More <Link href="/category/health/">health calculators</Link>.</p>
    </>
  );
}
