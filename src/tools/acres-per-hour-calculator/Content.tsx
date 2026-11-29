import Link from "next/link";

/** Brief + competitor findings: docs/research/acres-per-hour-calculator.md · research/acres-per-hour-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the acres per hour calculator</h2>
      <ol>
        <li>Pick imperial or metric units and enter the working width (deck, boom, header or toolbar) and any overlap between passes.</li>
        <li>Enter ground speed and field efficiency, or tap an operation in the ASABE table to use typical values.</li>
        <li>Add your field size and cost per hour to see job time and cost, or switch to <strong>Speed needed</strong> to find the speed for a target rate.</li>
      </ol>

      <h2 id="formula">Field capacity formula</h2>
      <div className="formula">Acres per hour = speed (mph) × width (ft) × efficiency ÷ 8.25<br />Hectares per hour = speed (km/h) × width (m) × efficiency ÷ 10<br />Time (h) = field size ÷ acres per hour · speed needed = acres per hour × 8.25 ÷ (width × efficiency)</div>
      <p>The result with efficiency at 100% is the <strong>theoretical field capacity</strong>; with your real efficiency it&apos;s the <strong>effective field capacity</strong> you can plan around.</p>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Rotary cutter:</strong> 15 ft at 5 mph, 80%: 5 × 15 × 0.8 ÷ 8.25 = <strong>7.27 ac/h</strong>; a 40-acre field takes 5.5 hours.</li>
        <li><strong>Sprayer:</strong> 90-ft boom at 8 mph, 80%: 8 × 90 × 0.8 ÷ 8.25 = <strong>69.8 ac/h</strong>.</li>
        <li><strong>Metric:</strong> 4.5 m at 8 km/h, 80%: 8 × 4.5 × 0.8 ÷ 10 = <strong>2.88 ha/h</strong>.</li>
        <li><strong>Zero-turn mower:</strong> 54-in deck at 8 mph, 80%: 8 × 4.5 × 0.8 ÷ 8.25 = <strong>3.5 ac/h</strong>.</li>
      </ul>

      <h2 id="efficiency">Tips: what lowers field efficiency</h2>
      <ul>
        <li><strong>Turning:</strong> short fields and irregular shapes mean more time at the headlands.</li>
        <li><strong>Overlap:</strong> overlapping passes cut the effective width; enter overlap separately so width stays accurate.</li>
        <li><strong>Stops:</strong> filling seed or spray tanks, unloading grain, unclogging and operator breaks.</li>
        <li><strong>Obstacles:</strong> trees, ditches, wet spots and terraces slow you down.</li>
      </ul>
      <h2 id="mowing">Mowing a lawn or pasture</h2>
      <ul>
        <li><strong>Size of the lawn:</strong> measure it with the area or square footage calculator; 1 acre = 43,560 ft².</li>
        <li><strong>Mowing pace:</strong> enter the speed you actually hold, not the mower&apos;s top speed; trimming around beds and trees slows you more than open ground.</li>
        <li><strong>Lawn conditions:</strong> tall, wet or thick grass and slopes need a slower speed and lower efficiency; enter both so the time estimate stays honest.</li>
      </ul>
      <p>Measure your own efficiency by timing a full job: divide the acres actually covered by the theoretical capacity × hours worked.</p>
      <p>Measure fields with the <Link href="/area-calculator/">area calculator</Link> or <Link href="/square-footage-calculator/">square footage calculator</Link>, total crew time with the <Link href="/hours-calculator/">hours calculator</Link>, or compare output per hour with the <Link href="/productivity-calculator/">productivity calculator</Link>. More <Link href="/category/construction/">home and land calculators</Link>.</p>
    </>
  );
}
