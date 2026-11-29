import Link from "next/link";

/** Brief + competitor findings: docs/research/odds-risk-calculator.md · research/odds-risk-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the odds ratio and relative risk calculator</h2>
      <ol>
        <li>Enter the four counts: exposed with and without the outcome (a, b), and unexposed with and without it (c, d). Rename the groups if you like.</li>
        <li>Choose a 90%, 95% or 99% confidence level.</li>
        <li>Read the odds ratio, relative risk and their confidence intervals, the risks in each group, the absolute risk difference, NNT or NNH and the p-value.</li>
      </ol>

      <h2 id="formula">Formulas</h2>
      <div className="formula">OR = (a·d) ÷ (b·c) · SE(ln OR) = √(1/a + 1/b + 1/c + 1/d)<br />RR = [a/(a+b)] ÷ [c/(c+d)] · SE(ln RR) = √(1/a − 1/(a+b) + 1/c − 1/(c+d))<br />CI = exp(ln estimate ± z × SE), z = 1.645 (90%), 1.960 (95%), 2.576 (99%) · NNT = 1 ÷ |risk difference|</div>

      <h2 id="example">Worked example</h2>
      <table>
        <thead><tr><th></th><th>Outcome yes</th><th>Outcome no</th><th>Total</th></tr></thead>
        <tbody>
          <tr><td>Exposed</td><td>a = 20</td><td>b = 80</td><td>100</td></tr>
          <tr><td>Unexposed</td><td>c = 10</td><td>d = 90</td><td>100</td></tr>
        </tbody>
      </table>
      <ul>
        <li>OR = (20 × 90) ÷ (80 × 10) = <strong>2.25</strong>, 95% CI 0.99 to 5.09.</li>
        <li>RR = 0.20 ÷ 0.10 = <strong>2.0</strong>, 95% CI 0.99 to 4.05.</li>
        <li>Risk difference = 10 percentage points → NNH = <strong>10</strong>. Both intervals just include 1, so this isn&apos;t significant at the 5% level (p ≈ 0.052).</li>
      </ul>

      <h2 id="interpret">Interpreting the results</h2>
      <ul>
        <li><strong>OR or RR = 1:</strong> no difference between groups.</li>
        <li><strong>Above 1:</strong> the outcome is more likely in the exposed group; <strong>below 1:</strong> less likely (protective).</li>
        <li><strong>Confidence interval:</strong> if it excludes 1, the association is statistically significant at that level; a wide interval means an imprecise estimate.</li>
        <li><strong>Association isn&apos;t causation:</strong> confounding and bias can produce ratios away from 1.</li>
      </ul>
      <p>Build confidence intervals for means and proportions with the <Link href="/confidence-interval-calculator/">confidence interval calculator</Link>, combine event probabilities with the <Link href="/probability-calculator/">probability calculator</Link>, or work with counts using the <Link href="/binomial-distribution-calculator/">binomial distribution calculator</Link> and <Link href="/normal-cdf-calculator/">normal CDF calculator</Link>. More <Link href="/category/math/">math and statistics calculators</Link>.</p>
    </>
  );
}
