import Link from "next/link";

/** Brief + competitor findings: docs/research/matrix-calculator.md · research/matrix-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the matrix multiplication calculator</h2>
      <ol>
        <li>Choose the operation: A × B, A + B, A − B, k × A, transpose or power.</li>
        <li>Set the size of each matrix (up to 8 × 8) and type the entries. Decimals and fractions like 3/4 work and are kept exact.</li>
        <li>Read the result and, for multiplication, the row-by-column working for every entry. Use the result as A to chain operations.</li>
      </ol>

      <h2 id="formula">Matrix multiplication formula</h2>
      <div className="formula">If A is m × n and B is n × p, then AB is m × p and c<sub>ij</sub> = a<sub>i1</sub>b<sub>1j</sub> + a<sub>i2</sub>b<sub>2j</sub> + … + a<sub>in</sub>b<sub>nj</sub><br />(A + B)<sub>ij</sub> = a<sub>ij</sub> + b<sub>ij</sub> · (kA)<sub>ij</sub> = k·a<sub>ij</sub> · (A<sup>T</sup>)<sub>ij</sub> = a<sub>ji</sub> · A<sup>n</sup> = A × A × … × A</div>

      <h2 id="example">Worked example</h2>
      <p>A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]]:</p>
      <ul>
        <li>c<sub>11</sub> = 1·5 + 2·7 = 19; c<sub>12</sub> = 1·6 + 2·8 = 22</li>
        <li>c<sub>21</sub> = 3·5 + 4·7 = 43; c<sub>22</sub> = 3·6 + 4·8 = 50</li>
        <li>So AB = <strong>[[19, 22], [43, 50]]</strong>, while BA = [[23, 34], [31, 46]].</li>
      </ul>

      <h2 id="sizes">Which products exist?</h2>
      <table>
        <thead><tr><th>A</th><th>B</th><th>AB</th></tr></thead>
        <tbody>
          <tr><td>2 × 3</td><td>3 × 2</td><td>2 × 2</td></tr>
          <tr><td>3 × 2</td><td>2 × 3</td><td>3 × 3</td></tr>
          <tr><td>1 × 3</td><td>3 × 1</td><td>1 × 1 (dot product)</td></tr>
          <tr><td>2 × 3</td><td>2 × 3</td><td>Not defined</td></tr>
        </tbody>
      </table>

      <h2 id="properties">Properties to remember</h2>
      <ul>
        <li><strong>Not commutative:</strong> AB is usually different from BA.</li>
        <li><strong>Associative:</strong> (AB)C = A(BC), so you can chain products in any grouping.</li>
        <li><strong>Identity:</strong> AI = IA = A, where I has 1s on the diagonal and 0s elsewhere.</li>
        <li><strong>Transpose of a product:</strong> (AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup>.</li>
      </ul>
      <p>Find determinants and inverses with the <Link href="/matrix-inverse-calculator/">matrix inverse calculator</Link>, solve linear systems with the <Link href="/substitution-calculator/">substitution method calculator</Link>, simplify fractional entries with the <Link href="/fraction-calculator/">fraction calculator</Link>, or handle huge results with the <Link href="/scientific-notation-calculator/">scientific notation calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
