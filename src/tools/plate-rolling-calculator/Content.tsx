import Link from "next/link";

/** Brief + competitor findings: docs/research/plate-rolling-calculator.md · research/plate-rolling-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the plate rolling calculator</h2>
      <ol>
        <li>Choose metric or imperial, enter the cylinder diameter and say whether it&apos;s the inside, outside or centerline diameter.</li>
        <li>Enter the plate thickness, keep K = 0.5 unless your shop uses another value, and set the arc angle (360° for a full cylinder) and any weld or trim allowance.</li>
        <li>Add plate width, material and your stock plate length for weight and the number of plates, or switch modes to find the diameter a plate will roll to.</li>
      </ol>

      <h2 id="formula">Blank length formula</h2>
      <div className="formula">Neutral diameter D<sub>n</sub> = ID + 2Kt = OD − 2(1 − K)t (K = 0.5 → ID + t = OD − t)<br />Blank length L = π × D<sub>n</sub> × angle ÷ 360 + allowance<br />Diameter from length: D<sub>n</sub> = L ÷ (π × angle ÷ 360) · weight = L × width × t × density</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Full cylinder:</strong> ID 1,000 mm, 10 mm plate: π × (1,000 + 10) = <strong>3,173.0 mm</strong>.</li>
        <li><strong>From OD:</strong> OD 48 in, 1/2 in plate: π × (48 − 0.5) = <strong>149.23 in</strong>.</li>
        <li><strong>Half shell:</strong> same 1,000 mm ID at 180°: 3,173 ÷ 2 = <strong>1,586.5 mm</strong>.</li>
        <li><strong>Weight:</strong> 3,173 × 1,500 × 10 mm of carbon steel = 47.6 dm³ × 7.85 = <strong>374 kg</strong>.</li>
      </ul>

      <h2 id="id-od">Why ID or OD alone gives the wrong length</h2>
      <table>
        <thead><tr><th>Measured on</th><th>1,000 mm ID, 10 mm plate</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td>Inside diameter</td><td>π × 1,000 = 3,141.6 mm</td><td>31 mm short</td></tr>
          <tr><td>Centerline</td><td>π × 1,010 = 3,173.0 mm</td><td>Correct</td></tr>
          <tr><td>Outside diameter</td><td>π × 1,020 = 3,204.4 mm</td><td>31 mm long</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Tips for rolling plate</h2>
      <ul>
        <li><strong>Pre-bend the ends</strong> on a press brake or with the rolls&apos; pre-bend function, or the last part of each end stays flat.</li>
        <li><strong>Roll a test piece</strong> for thick plate or tight diameters; real plates stretch a little, and shops keep their own correction data.</li>
        <li><strong>Check machine capacity:</strong> minimum diameter and maximum thickness depend on your rolls and the material&apos;s strength.</li>
      </ul>
      <p>Find the volume a rolled tank will hold with the <Link href="/cylinder-volume-calculator/">cylinder volume calculator</Link> or the <Link href="/volume-calculator/">volume calculator</Link>, work out plate area with the <Link href="/area-calculator/">area calculator</Link>, or estimate timber for jigs with the <Link href="/board-foot-calculator/">board foot calculator</Link>. More <Link href="/category/construction/">construction calculators</Link>.</p>
    </>
  );
}
