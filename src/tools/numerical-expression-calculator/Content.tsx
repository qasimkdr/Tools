import Link from "next/link";

/** Brief + competitor findings: docs/research/numerical-expression-calculator.md · research/numerical-expression-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the numerical expression calculator</h2>
      <ol>
        <li>Type or paste the expression. You can use × or *, ÷ or /, ^ for powers, any brackets, fractions such as 3/4, decimals, √( ) and abs( ). Multiplication next to a bracket, like 2(3 + 4), works too.</li>
        <li>Read the value as an exact fraction, a decimal and a mixed number.</li>
        <li>Follow the steps: each line shows which operation was done, and why it came next, and the rewritten expression.</li>
      </ol>

      <h2 id="formula">Order of operations (PEMDAS / BODMAS)</h2>
      <div className="formula">1. Parentheses / brackets, innermost first<br />2. Exponents and roots (powers stack right to left: 2^3^2 = 2^9)<br />3. Multiplication and division, left to right<br />4. Addition and subtraction, left to right</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>3 + 4 × (2 − 5)²</strong>: brackets 2 − 5 = −3; exponent (−3)² = 9; multiply 4 × 9 = 36; add 3 + 36 = <strong>39</strong>.</li>
        <li><strong>[12 − (4 + 2)] ÷ 3</strong>: 4 + 2 = 6; 12 − 6 = 6; 6 ÷ 3 = <strong>2</strong>.</li>
        <li><strong>1/2 + 2/3 × 3/4</strong>: left to right, 1 ÷ 2 = 1/2; 2 ÷ 3 = 2/3; 2/3 × 3 = 2; 2 ÷ 4 = 1/2; then 1/2 + 1/2 = <strong>1</strong>.</li>
        <li><strong>10 − 4 − 3</strong>: left to right, (10 − 4) − 3 = <strong>3</strong>, not 10 − 1 = 9.</li>
      </ul>

      <h2 id="mistakes">Common mistakes</h2>
      <table>
        <thead><tr><th>Expression</th><th>Wrong</th><th>Right</th></tr></thead>
        <tbody>
          <tr><td>6 ÷ 2 × 3</td><td>1 (multiplying first)</td><td>9</td></tr>
          <tr><td>−3²</td><td>9</td><td>−9</td></tr>
          <tr><td>10 − 4 − 3</td><td>9</td><td>3</td></tr>
          <tr><td>2 + 3 × 4</td><td>20</td><td>14</td></tr>
        </tbody>
      </table>
      <p>Work with fractions in the <Link href="/fraction-calculator/">fraction calculator</Link>, powers and roots in the <Link href="/exponent-calculator/">exponent calculator</Link> and <Link href="/square-root-calculator/">square root calculator</Link>, decimals in the <Link href="/decimals-calculator/">decimals calculator</Link>, or percentages in the <Link href="/percent-calculator/">percent calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
