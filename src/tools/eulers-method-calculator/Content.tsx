import Link from "next/link";

/** Brief + competitor findings: docs/research/eulers-method-calculator.md · research/eulers-method-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the Euler&apos;s method calculator</h2>
      <ol>
        <li>Type the right-hand side of dy/dx = f(x, y), for example <code>x + y</code> or <code>y*cos(x)</code>.</li>
        <li>Enter the initial point x₀, y₀ and the step size h, then either the x where you want y, or the number of steps.</li>
        <li>Pick Euler, improved Euler or RK4. Optionally enter the exact solution to see the error. Read the steps, compare methods, and download the table.</li>
      </ol>

      <h2 id="formula">Formulas</h2>
      <div className="formula">Euler: yₙ₊₁ = yₙ + h·f(xₙ, yₙ), xₙ₊₁ = xₙ + h<br />Improved Euler (Heun): yₙ₊₁ = yₙ + (h/2)[k₁ + f(xₙ + h, yₙ + h·k₁)], k₁ = f(xₙ, yₙ)<br />RK4: yₙ₊₁ = yₙ + (h/6)(k₁ + 2k₂ + 2k₃ + k₄)</div>

      <h2 id="example">Worked example</h2>
      <p>dy/dx = x + y, y(0) = 1, h = 0.1, find y(1). Exact solution: y = 2eˣ − x − 1, so y(1) = 2e − 2 = 3.436564.</p>
      <table>
        <thead><tr><th>n</th><th>xₙ</th><th>yₙ (Euler)</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>0</td><td>1</td></tr>
          <tr><td>1</td><td>0.1</td><td>1.1</td></tr>
          <tr><td>2</td><td>0.2</td><td>1.22</td></tr>
          <tr><td>3</td><td>0.3</td><td>1.362</td></tr>
          <tr><td>10</td><td>1.0</td><td>3.187485</td></tr>
        </tbody>
      </table>
      <p>Improved Euler gives 3.428162 and RK4 gives 3.436559 for the same step size.</p>

      <h2 id="tips">Tips</h2>
      <ul>
        <li><strong>Check convergence:</strong> halve h and compare; Euler&apos;s error should roughly halve.</li>
        <li><strong>Going backwards:</strong> use a negative h to step to smaller x.</li>
        <li><strong>Write multiplication clearly:</strong> 2xy works, but sin(x)·y is clearer as sin(x)*y.</li>
      </ul>
      <p>Differentiate implicit relations with the <Link href="/implicit-differentiation-calculator/">implicit differentiation calculator</Link>, break rational functions apart with the <Link href="/partial-fraction-calculator/">partial fraction calculator</Link>, or work with powers in the <Link href="/exponent-calculator/">exponent calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
