import Link from "next/link";

/** Brief + competitor findings: docs/research/substitution-calculator.md · research/substitution-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the substitution method calculator</h2>
      <ol>
        <li>Choose 2 equations (x and y) or 3 equations (x, y and z).</li>
        <li>Type each equation, for example <code>2x + 3y = 12</code> or <code>y = 2x - 1</code>. Variables can be on either side, and coefficients can be fractions (1/3y) or decimals.</li>
        <li>Read the solution, the full substitution working with exact fractions, the check, and for two equations a graph of the lines.</li>
      </ol>

      <h2 id="method">The substitution method, step by step</h2>
      <div className="formula">a₁x + b₁y = c₁ and a₂x + b₂y = c₂<br />1) Solve one equation for a variable: x = (c₂ − b₂y) ÷ a₂ · 2) Substitute into the other equation · 3) Solve for y · 4) Back-substitute for x · 5) Check</div>
      <p>Each substitution removes one variable. With two equations you&apos;re left with one equation in one unknown; with three equations, the first substitution leaves a two-equation system that you solve the same way.</p>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>2x + 3y = 12 and x − y = 1:</strong> from the second, x = y + 1. Substitute: 2(y + 1) + 3y = 12 → 5y + 2 = 12 → y = 2. Then x = 2 + 1 = <strong>3</strong>. Check: 2(3) + 3(2) = 12 ✓, 3 − 2 = 1 ✓.</li>
        <li><strong>y = 2x − 1 and 3x + 2y = 12:</strong> substitute y: 3x + 2(2x − 1) = 12 → 7x = 14 → x = 2, y = 2(2) − 1 = <strong>3</strong>.</li>
        <li><strong>x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2:</strong> x = 6 − y − z gives −3y − z = −9 and y − 2z = −4; then z = 9 − 3y, so 7y = 14, y = 2, z = 3 and x = <strong>1</strong>.</li>
      </ul>

      <h2 id="types">Three possible outcomes</h2>
      <table>
        <thead><tr><th>What substitution gives</th><th>Meaning</th><th>Graph (2 variables)</th></tr></thead>
        <tbody>
          <tr><td>A value for each variable</td><td>One solution (consistent)</td><td>Lines cross at one point</td></tr>
          <tr><td>A false statement, e.g. 0 = −2</td><td>No solution (inconsistent)</td><td>Parallel lines</td></tr>
          <tr><td>A true statement, e.g. 0 = 0</td><td>Infinitely many (dependent)</td><td>Same line</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Tips and common mistakes</h2>
      <ul>
        <li><strong>Use brackets when you substitute.</strong> 2(y + 1), not 2y + 1; dropping the brackets is the most common error.</li>
        <li><strong>Isolate a variable with coefficient 1.</strong> It keeps the arithmetic free of fractions.</li>
        <li><strong>Substitute into the other equation.</strong> Putting the expression back into the same equation only gives 0 = 0.</li>
        <li><strong>Keep fractions exact.</strong> Rounding 1/3 to 0.33 midway can give a slightly wrong answer; the calculator works in exact fractions.</li>
      </ul>
      <p>For larger systems, solve with the <Link href="/matrix-inverse-calculator/">matrix inverse calculator</Link> (x = A⁻¹b). Simplify fractional answers with the <Link href="/fraction-calculator/">fraction calculator</Link>, solve single ratios with the <Link href="/proportion-calculator/">proportion calculator</Link>, or split rational expressions with the <Link href="/partial-fraction-calculator/">partial fraction calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
