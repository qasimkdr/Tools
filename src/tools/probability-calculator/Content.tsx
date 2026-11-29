import Link from "next/link";

/** Brief + competitor findings: docs/research/probability-calculator.md · research/probability-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the probability calculator</h2>
      <ol>
        <li><strong>Two events:</strong> enter P(A) and P(B) and say whether they&apos;re independent, mutually exclusive, or whether you know P(A and B) or P(B | A). Read and, or, neither, exactly one and conditional probabilities with a Venn diagram.</li>
        <li><strong>Repeated tries:</strong> enter the chance on one try and the number of tries for the chance of at least once, never and every time.</li>
        <li><strong>Single event:</strong> enter favorable and total outcomes for the probability, its complement and the odds.</li>
      </ol>

      <h2 id="formula">Probability rules</h2>
      <div className="formula">Complement: P(not A) = 1 − P(A) · independent: P(A and B) = P(A) × P(B)<br />Addition: P(A or B) = P(A) + P(B) − P(A and B) · conditional: P(A | B) = P(A and B) ÷ P(B)<br />Repeats: P(at least one in n) = 1 − (1 − p)ⁿ · odds in favor = p ÷ (1 − p)</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Independent:</strong> P(A) = 0.5, P(B) = 0.4 → and = 0.2, or = 0.5 + 0.4 − 0.2 = <strong>0.7</strong>, neither = 0.3.</li>
        <li><strong>Mutually exclusive:</strong> P(A) = 0.3, P(B) = 0.2 → or = <strong>0.5</strong>, and = 0.</li>
        <li><strong>Dependent:</strong> draw 2 aces without replacement: P(first ace) = 4/52, P(second | first) = 3/51 → both = <strong>0.45%</strong>.</li>
        <li><strong>Repeats:</strong> at least one six in 4 rolls = 1 − (5/6)⁴ = <strong>51.8%</strong>; you need 17 rolls for a 95% chance.</li>
      </ul>

      <h2 id="words">Words to rules</h2>
      <table>
        <thead><tr><th>Wording</th><th>Rule</th></tr></thead>
        <tbody>
          <tr><td>&quot;and&quot;, &quot;both&quot;</td><td>Multiply (with P(B | A) if dependent)</td></tr>
          <tr><td>&quot;or&quot;, &quot;at least one of&quot;</td><td>Add, subtract the overlap</td></tr>
          <tr><td>&quot;not&quot;, &quot;neither&quot;</td><td>1 minus the probability</td></tr>
          <tr><td>&quot;given&quot;, &quot;if&quot;</td><td>Conditional: divide by P(given)</td></tr>
        </tbody>
      </table>
      <p>For exactly k successes in n tries use the <Link href="/binomial-distribution-calculator/">binomial distribution calculator</Link>; for draws without replacement the <Link href="/hypergeometric-calculator/">hypergeometric calculator</Link>; for bell-curve probabilities the <Link href="/normal-cdf-calculator/">normal CDF calculator</Link>. Simulate draws with the <Link href="/random-number-generator/">random number generator</Link> or convert to percentages with the <Link href="/percent-calculator/">percent calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
