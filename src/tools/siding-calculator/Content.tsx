import Link from "next/link";

/** Brief + competitor findings: docs/research/siding-calculator.md · research/siding-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the siding calculator</h2>
      <ol>
        <li>Enter each wall&apos;s width and height in feet. For a gable end, also enter the peak height (the triangle above the wall).</li>
        <li>Enter the number and size of windows and doors, plus any other openings like a garage door.</li>
        <li>Set a waste allowance, and optionally the exposure and piece length for lap siding and a price per square.</li>
      </ol>

      <h2 id="formula">Siding formulas</h2>
      <div className="formula">Wall area = width × height · gable area = width × peak height ÷ 2<br />Net area = walls + gables − openings · order = net × (1 + waste %)<br />Squares = order ÷ 100 (round up) · pieces = order ÷ (exposure in ft × piece length)</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>Walls: 40 × 9 × 2 + 30 × 9 × 2 = 1,260 sq ft. Gables: 2 × (30 × 8 ÷ 2) = 240 sq ft.</li>
        <li>Openings: 8 windows × 3 × 4 ft = 96 sq ft, plus 2 doors × 3 × 6.67 ft = 40 sq ft → 136 sq ft.</li>
        <li>Net: 1,500 − 136 = 1,364 sq ft; with 10% waste 1,500.4 sq ft = 15.004 squares → order <strong>16 squares</strong>.</li>
      </ul>

      <h2 id="types">Siding types</h2>
      <table>
        <thead><tr><th>Type</th><th>Sold by</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Vinyl</td><td>Square (boxes)</td><td>Light, low maintenance</td></tr>
          <tr><td>Fiber cement</td><td>Piece / square</td><td>Heavy, fire resistant; check exposure on the product</td></tr>
          <tr><td>Wood / engineered wood</td><td>Piece or board foot</td><td>Needs painting or staining</td></tr>
        </tbody>
      </table>
      <p>Measure areas with the <Link href="/square-footage-calculator/">square footage calculator</Link>, plan the eaves with the <Link href="/soffit-calculator/">soffit calculator</Link>, the roof with the <Link href="/roofing-calculator/">roofing calculator</Link>, framing with the <Link href="/stud-calculator/">stud calculator</Link>, or interior panelling with the <Link href="/wainscoting-calculator/">wainscoting calculator</Link>. More <Link href="/category/construction/">construction calculators</Link>.</p>
    </>
  );
}
