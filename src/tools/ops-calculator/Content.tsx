import Link from "next/link";

/** Brief + competitor findings: docs/research/ops-calculator.md · research/ops-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the OPS calculator</h2>
      <ol>
        <li>Enter the batting stats: at-bats, hits, doubles, triples, home runs, walks, hit-by-pitches and sacrifice flies. Or switch to <strong>OBP and SLG</strong> if you already know them.</li>
        <li>Read OPS, OBP, SLG, batting average, total bases, isolated power and the slash line, plus where the OPS falls on Bill James&apos;s scale.</li>
        <li>Add league OBP and SLG to get OPS+.</li>
      </ol>

      <h2 id="formula">OPS formula</h2>
      <div className="formula">OBP = (H + BB + HBP) ÷ (AB + BB + HBP + SF)<br />SLG = TB ÷ AB, where TB = 1B + 2×2B + 3×3B + 4×HR<br />OPS = OBP + SLG · OPS+ = 100 × (OBP ÷ lgOBP + SLG ÷ lgSLG − 1)</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>Stats: 500 AB, 150 H (30 2B, 5 3B, 25 HR), 60 BB, 5 HBP, 5 SF.</li>
        <li>Singles = 150 − 30 − 5 − 25 = 90; TB = 90 + 60 + 15 + 100 = 265.</li>
        <li>OBP = (150 + 60 + 5) ÷ (500 + 60 + 5 + 5) = 215 ÷ 570 = <strong>.377</strong>; SLG = 265 ÷ 500 = <strong>.530</strong>.</li>
        <li>OPS = .377 + .530 = <strong>.907</strong>. With league OBP .320 and SLG .410, OPS+ = 100 × (1.179 + 1.293 − 1) = <strong>147</strong>.</li>
      </ul>

      <h2 id="stats">Batting stats explained</h2>
      <table>
        <thead><tr><th>Stat</th><th>What it measures</th></tr></thead>
        <tbody>
          <tr><td>AVG</td><td>Hits per at-bat</td></tr>
          <tr><td>OBP</td><td>How often a batter reaches base</td></tr>
          <tr><td>SLG</td><td>Total bases per at-bat (power)</td></tr>
          <tr><td>ISO</td><td>Extra-base power: SLG − AVG</td></tr>
          <tr><td>OPS+</td><td>OPS relative to the league (100 = average)</td></tr>
        </tbody>
      </table>
      <p>Pitching stats? Use the <Link href="/earned-run-average-calculator/">ERA calculator</Link>. Average a season&apos;s numbers with the <Link href="/average-calculator/">average calculator</Link> or turn any stat into a percentage with the <Link href="/percent-calculator/">percent calculator</Link>. Bowling league? Try the <Link href="/bowling-score-calculator/">bowling score calculator</Link>. More <Link href="/category/education/">sports and education calculators</Link>.</p>
    </>
  );
}
