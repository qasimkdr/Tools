import Link from "next/link";

/** Brief + competitor findings: docs/research/octagon-calculator.md · research/octagon-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the octagon calculator</h2>
      <ol>
        <li>Choose which measurement you know: side, area, perimeter, apothem, circumradius, or the width across the flats or corners.</li>
        <li>Enter the value and your unit (in, ft, cm…), and optionally a cost per square unit for materials.</li>
        <li>Read every other measurement, the angles, the corner cut for making one from a square, and the steps.</li>
      </ol>

      <h2 id="formula">Regular octagon formulas</h2>
      <div className="formula">Area = 2(1 + √2) a² ≈ 4.8284 a² · perimeter = 8a<br />Apothem r = a(1 + √2) ÷ 2 ≈ 1.2071a · circumradius R = a ÷ (2 sin 22.5°) ≈ 1.3066a<br />Across flats = 2r ≈ 2.4142a · across corners = 2R ≈ 2.6131a · short diagonal = a√(2 + √2) ≈ 1.8478a</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Side 5 in:</strong> area 4.8284 × 25 = <strong>120.71 in²</strong>; perimeter 40 in; across flats 12.07 in; across corners 13.07 in.</li>
        <li><strong>Area 200 ft²:</strong> side √(200 ÷ 4.8284) = <strong>6.44 ft</strong>; perimeter 51.5 ft.</li>
        <li><strong>Across flats 36 in</strong> (a gazebo or table): side 36 ÷ 2.4142 = <strong>14.91 in</strong>; area 1,073.6 in² (7.46 ft²).</li>
      </ul>

      <h2 id="build">Tips for building an octagon</h2>
      <table>
        <thead><tr><th>Task</th><th>Number to use</th></tr></thead>
        <tbody>
          <tr><td>Frame or picture miter</td><td>22.5° on each end, 8 pieces</td></tr>
          <tr><td>Cut from a square</td><td>Square = width across flats; cut 0.707 × side off each corner</td></tr>
          <tr><td>Interior angle</td><td>135°</td></tr>
          <tr><td>Central angle</td><td>45°</td></tr>
        </tbody>
      </table>
      <p>These formulas are for a <strong>regular, convex</strong> octagon (all sides and angles equal, every corner pointing outward). A concave octagon has at least one corner pointing inward and needs to be split into simpler shapes.</p>
      <p>Work out irregular shapes with the <Link href="/area-calculator/">area calculator</Link>, flooring with the <Link href="/square-footage-calculator/">square footage calculator</Link>, an octagonal deck with the <Link href="/decking-calculator/">decking calculator</Link>, or diagonals and triangles with the <Link href="/right-triangle-calculator/">right triangle calculator</Link> and the <Link href="/hypotenuse-calculator/">hypotenuse calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
