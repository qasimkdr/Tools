import Link from "next/link";

/** Brief + competitor findings: docs/research/construction-calculator.md · research/construction-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the construction calculator</h2>
      <ol>
        <li>Type measurements with units, the way they&apos;re written on a plan: <code>10&apos; 6 1/2&quot;</code>, <code>10ft 6-1/2in</code>, <code>3.5 m</code> or <code>120 cm</code>. The buttons add feet and inch marks, operators and common fractions.</li>
        <li>Use + and − between lengths, × and ÷ with plain numbers (× 4), and length × length for area or length × length × length for volume. Brackets work.</li>
        <li>Pick how finely to round fractions (1″ down to 1/64″). The result shows feet-inches, inches, decimal feet, yards and metric; or square/cubic units for area and volume.</li>
        <li>Switch to <strong>Rise, run &amp; diagonal</strong> to solve a right triangle from rise and run, run and pitch, or diagonal and run.</li>
      </ol>

      <h2 id="formula">Feet and inches formulas</h2>
      <div className="formula">1 ft = 12 in · 1 yd = 3 ft = 36 in · 1 in = 2.54 cm (exact)<br />Decimal feet = feet + inches ÷ 12 · fraction = round(decimal × 16) ÷ 16<br />Area (sq ft) = length × width · volume (cu yd) = L × W × H (ft) ÷ 27<br />Diagonal = √(rise² + run²) · pitch = rise ÷ run × 12</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Add:</strong> 10&apos; 6 1/2&quot; + 3&apos; 4 3/4&quot; = <strong>13&apos; 11 1/4&quot;</strong> (167.25 in, 13.9375 ft, 4.248 m).</li>
        <li><strong>Subtract:</strong> 16&apos; − 5&apos; 8 3/8&quot; = <strong>10&apos; 3 5/8&quot;</strong>.</li>
        <li><strong>Multiply:</strong> 12&apos; 3&quot; × 4 = <strong>49&apos; 0&quot;</strong>.</li>
        <li><strong>Divide:</strong> 30&apos; ÷ 16&quot; = 22.5 spacings.</li>
        <li><strong>Volume:</strong> 20&apos; × 10&apos; × 4&quot; = 66.667 cu ft = <strong>2.469 cu yd</strong>.</li>
        <li><strong>Triangle:</strong> rise 6&apos;, run 12&apos; → diagonal 13&apos; 5&quot; (160.997 in), pitch 6/12, angle 26.57°.</li>
      </ul>

      <h2 id="fractions">Inch fractions to decimals</h2>
      <table>
        <thead><tr><th>Fraction</th><th>Decimal inch</th><th>Millimeters</th></tr></thead>
        <tbody>
          <tr><td>1/16″</td><td>0.0625</td><td>1.5875</td></tr>
          <tr><td>1/8″</td><td>0.125</td><td>3.175</td></tr>
          <tr><td>1/4″</td><td>0.25</td><td>6.35</td></tr>
          <tr><td>3/8″</td><td>0.375</td><td>9.525</td></tr>
          <tr><td>1/2″</td><td>0.5</td><td>12.7</td></tr>
          <tr><td>5/8″</td><td>0.625</td><td>15.875</td></tr>
          <tr><td>3/4″</td><td>0.75</td><td>19.05</td></tr>
          <tr><td>7/8″</td><td>0.875</td><td>22.225</td></tr>
        </tbody>
      </table>

      <h2 id="inches-to-feet">Inches to decimal feet</h2>
      <table>
        <thead><tr><th>Inches</th><th>Feet</th><th>Inches</th><th>Feet</th></tr></thead>
        <tbody>
          <tr><td>1″</td><td>0.0833</td><td>7″</td><td>0.5833</td></tr>
          <tr><td>2″</td><td>0.1667</td><td>8″</td><td>0.6667</td></tr>
          <tr><td>3″</td><td>0.25</td><td>9″</td><td>0.75</td></tr>
          <tr><td>4″</td><td>0.3333</td><td>10″</td><td>0.8333</td></tr>
          <tr><td>5″</td><td>0.4167</td><td>11″</td><td>0.9167</td></tr>
          <tr><td>6″</td><td>0.5</td><td>12″</td><td>1</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Tips on site</h2>
      <ul>
        <li>Surveyors&apos; tapes read in tenths of a foot: 0.1 ft is 1.2 inches, not 1 inch.</li>
        <li>Round cuts to the precision you can mark: 1/16″ is typical for framing and trim, 1/32″ for cabinetry.</li>
        <li>Measure twice and add waste to material orders after the math.</li>
      </ul>
      <p>Plain fractions are easier in the <Link href="/fraction-calculator/">fraction calculator</Link>. For materials, use the <Link href="/square-footage-calculator/">square footage calculator</Link>, <Link href="/linear-feet-calculator/">linear feet calculator</Link>, <Link href="/board-foot-calculator/">board foot calculator</Link> or <Link href="/cubic-yard-calculator/">cubic yard calculator</Link>; for roofs, the <Link href="/rafter-length-calculator/">rafter length calculator</Link>. More <Link href="/category/construction/">construction calculators</Link>.</p>
    </>
  );
}
