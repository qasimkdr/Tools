import Link from "next/link";

/** Brief + competitor findings: docs/research/exponent-calculator.md · research/exponent-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the exponent calculator</h2>
      <ol>
        <li><strong>bⁿ:</strong> enter a base and an exponent (whole number, decimal, negative or a fraction like 2/3) for the result, scientific notation and steps.</li>
        <li><strong>Solve base / Solve exponent:</strong> enter the result and the value you know to find the missing one.</li>
        <li><strong>Simplify:</strong> type an expression in one variable, like <code>x^3 * x^-5 / x^2</code> or <code>(a^2)^-3 * a</code>, to rewrite it with a single positive exponent.</li>
      </ol>

      <h2 id="formula">Exponent formulas</h2>
      <div className="formula">bⁿ = b × b × … × b (n times) · b⁰ = 1 · b⁻ⁿ = 1 ÷ bⁿ · b^(p/q) = (q-th root of b)ᵖ<br />Solve for the base: b = r^(1/n) · solve for the exponent: n = log r ÷ log b</div>

      <h2 id="rules">Laws of exponents</h2>
      <table>
        <thead><tr><th>Rule</th><th>Formula</th><th>Example</th></tr></thead>
        <tbody>
          <tr><td>Product</td><td>aᵐ · aⁿ = aᵐ⁺ⁿ</td><td>x² · x³ = x⁵</td></tr>
          <tr><td>Quotient</td><td>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</td><td>x⁷ ÷ x³ = x⁴</td></tr>
          <tr><td>Power of a power</td><td>(aᵐ)ⁿ = aᵐⁿ</td><td>(x²)³ = x⁶</td></tr>
          <tr><td>Zero exponent</td><td>a⁰ = 1</td><td>5⁰ = 1</td></tr>
          <tr><td>Negative exponent</td><td>a⁻ⁿ = 1/aⁿ</td><td>2⁻³ = 1/8</td></tr>
          <tr><td>Fractional exponent</td><td>a^(p/q) = (ᵠ√a)ᵖ</td><td>8^(2/3) = 4</td></tr>
        </tbody>
      </table>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>2¹⁰</strong> = 1,024; <strong>2¹⁰⁰</strong> has 31 digits, about 1.27 × 10³⁰ (the calculator prints every digit).</li>
        <li><strong>5⁻²</strong> = 1 ÷ 25 = 0.04.</li>
        <li><strong>(−8)^(1/3)</strong> = −2, because the cube root of a negative number is negative.</li>
        <li><strong>Simplify</strong> (x²)⁻³ · x = x⁻⁶ · x = x⁻⁵ = <strong>1/x⁵</strong>.</li>
        <li><strong>Solve</strong> 2ⁿ = 1,024 → n = ln 1,024 ÷ ln 2 = <strong>10</strong>.</li>
      </ul>

      <h2 id="real-life">Exponents in real life: doubling</h2>
      <p>Anything that doubles at a steady rate grows as 2ⁿ. Bacteria that divide every 20 minutes go from 1 cell to 2³ = 8 cells in an hour and 2⁷² (about 4.7 × 10²¹) in a day, if nothing limits them. The same maths describes compound interest and computer memory sizes (2¹⁰ = 1,024 bytes in a kibibyte).</p>

      <h2 id="mistakes">Common mistakes</h2>
      <ul>
        <li><strong>−3² vs (−3)²:</strong> −3² = −9 because the exponent applies before the minus sign; (−3)² = 9. Use brackets for negative bases.</li>
        <li><strong>Adding instead of multiplying:</strong> (x²)³ is x⁶, not x⁵.</li>
        <li><strong>Different bases:</strong> x² · y³ can&apos;t be combined; the product and quotient rules need the same base.</li>
      </ul>
      <p>Write very large or small results with the <Link href="/scientific-notation-calculator/">scientific notation calculator</Link>, simplify roots with the <Link href="/simplify-radicals-calculator/">simplify radicals calculator</Link> and the <Link href="/square-root-calculator/">square root calculator</Link>, or work with fractional answers in the <Link href="/fraction-calculator/">fraction calculator</Link>. Powers of 2 power the <Link href="/binary-calculator/">binary calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
