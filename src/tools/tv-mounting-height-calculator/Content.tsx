import Link from "next/link";

/** Brief + competitor findings: docs/research/tv-mounting-height-calculator.md · research/tv-mounting-height-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the TV mounting height calculator</h2>
      <ol>
        <li>Enter the TV size (diagonal, inches), its aspect ratio, your seated eye height and how far you sit from the screen.</li>
        <li>Optional: the top of a fireplace or furniture the TV must sit above, a center height you&apos;re considering, and the mount&apos;s plate offset.</li>
        <li>Read the center, bottom and top heights, the wall-plate height, the angle you&apos;ll look up, the tilt to use and the recommended viewing distances.</li>
      </ol>

      <h2 id="formula">TV height formulas</h2>
      <div className="formula">Screen height = diagonal × 9 ÷ √(16² + 9²) = diagonal × 0.490 (16:9) · width = diagonal × 0.872<br />Center height = seated eye height · bottom = center − height ÷ 2 · plate = bottom + plate offset<br />Look-up angle = atan((center − eye) ÷ distance) · distance for angle θ = width ÷ (2 × tan(θ ÷ 2))</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>65-inch, eye height 42 in:</strong> height 31.9 in → bottom edge 42 − 15.9 = <strong>26.1 in</strong>, top 57.9 in.</li>
        <li><strong>Over a 50-inch mantel:</strong> center = 50 + 15.9 = 65.9 in; from 10 ft away you look up atan(23.9 ÷ 120) = <strong>11.3°</strong>, so tilt the TV about 11° down.</li>
        <li><strong>Distance:</strong> a 65-inch screen is 56.7 in wide: 30° → 56.7 ÷ (2 × tan 15°) = 105.7 in (<strong>8.8 ft</strong>); 40° → 77.8 in (6.5 ft).</li>
      </ul>

      <h2 id="sizes">16:9 TV dimensions by size</h2>
      <table>
        <thead><tr><th>TV size</th><th>Width</th><th>Height</th></tr></thead>
        <tbody>
          <tr><td>43″</td><td>37.5 in</td><td>21.1 in</td></tr>
          <tr><td>55″</td><td>47.9 in</td><td>27.0 in</td></tr>
          <tr><td>65″</td><td>56.7 in</td><td>31.9 in</td></tr>
          <tr><td>75″</td><td>65.4 in</td><td>36.8 in</td></tr>
          <tr><td>85″</td><td>74.1 in</td><td>41.7 in</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Mounting tips</h2>
      <ul>
        <li>Mark the center height on the wall with painter&apos;s tape and sit in your seat before drilling.</li>
        <li>Fix the mount into wall studs or use anchors rated for the TV&apos;s weight; the <Link href="/stud-calculator/">stud calculator</Link> helps with stud spacing.</li>
        <li>Plan the power outlet and cable path behind the screen, and leave room for the TV&apos;s depth when tilted.</li>
      </ul>
      <p>Convert your own height with the <Link href="/height-calculator/">height calculator</Link>, check angles and diagonals with the <Link href="/right-triangle-calculator/">right triangle calculator</Link>, or plan room lighting with the <Link href="/recessed-light-calculator/">recessed light calculator</Link>. More <Link href="/category/construction/">home calculators</Link>.</p>
    </>
  );
}
