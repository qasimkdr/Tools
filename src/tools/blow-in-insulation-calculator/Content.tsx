import Link from "next/link";

/** Brief + competitor findings: docs/research/blow-in-insulation-calculator.md · research/blow-in-insulation-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the blow-in insulation calculator</h2>
      <ol>
        <li>Enter the attic floor area (length × width or square feet).</li>
        <li>Enter the type and depth of insulation already there, and your target R-value (see ENERGY STAR&apos;s map for your climate zone).</li>
        <li>Pick the material you&apos;ll blow in. Add the bag&apos;s coverage at your target R and its price for bags and cost.</li>
      </ol>

      <h2 id="formula">Blown-in insulation formulas</h2>
      <div className="formula">Existing R ≈ existing depth × R per inch · R to add = target R − existing R<br />Depth to add = R to add ÷ R per inch · volume = area × depth<br />Bags = area ÷ bag coverage at the target R (round up)</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>Attic 40 × 25 ft = 1,000 sq ft with 3.5 in of old fiberglass ≈ R-8.75.</li>
        <li>Target R-49: add R-40.25. With loose-fill fiberglass at R-2.5/in: 40.25 ÷ 2.5 = <strong>16.1 in</strong>.</li>
        <li>Volume: 1,000 × 16.1 ÷ 12 = <strong>1,342 cu ft</strong> (49.7 cu yd). If the bag covers 40 sq ft at R-49 (check yours), that&apos;s <strong>25 bags</strong>.</li>
      </ul>

      <h2 id="materials">Loose-fill materials compared</h2>
      <table>
        <thead><tr><th>Material</th><th>Typical R per inch</th><th>Inches for R-49</th></tr></thead>
        <tbody>
          <tr><td>Fiberglass</td><td>2.5</td><td>19.6</td></tr>
          <tr><td>Rock (mineral) wool</td><td>2.8</td><td>17.5</td></tr>
          <tr><td>Cellulose</td><td>3.7</td><td>13.2</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Tips before you blow</h2>
      <ul>
        <li>Air-seal first: caulk and foam gaps around pipes, wires and the attic hatch.</li>
        <li>Install baffles at the eaves so insulation doesn&apos;t block soffit vents.</li>
        <li>Keep insulation away from recessed lights and flues unless they&apos;re rated for contact; use proper dams.</li>
        <li>Mark target depth on rulers stapled to joists so you blow an even layer.</li>
      </ul>
      <p>Measure attic area with the <Link href="/square-footage-calculator/">square footage calculator</Link>, size heating and cooling with the <Link href="/btu-calculator/">BTU calculator</Link>, plan a re-roof with the <Link href="/roofing-calculator/">roofing calculator</Link>, ceiling repairs with the <Link href="/drywall-calculator/">drywall calculator</Link>, or convert volume with the <Link href="/cubic-yard-calculator/">cubic yard calculator</Link>. More <Link href="/category/construction/">construction calculators</Link>.</p>
    </>
  );
}
