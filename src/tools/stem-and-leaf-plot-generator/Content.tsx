import Link from "next/link";

/** Brief + competitor findings: docs/research/stem-and-leaf-plot-generator.md · research/stem-and-leaf-plot-generator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the stem and leaf plot generator</h2>
      <ol>
        <li>Paste or type your numbers, separated by commas, spaces or new lines. Decimals and negative numbers work.</li>
        <li>Keep the automatic leaf unit or choose one, and split stems if the rows are crowded. Tick the outlier option to leave out values beyond Tukey&apos;s fences.</li>
        <li>Choose <strong>Back-to-back</strong> to compare two data sets. Copy the plot as text or read the summary statistics below it.</li>
      </ol>

      <h2 id="formula">How values become stems and leaves</h2>
      <div className="formula">n = value ÷ leaf unit (rounded) · stem = n ÷ 10 (whole part) · leaf = last digit of n<br />Key: stem | leaf = (10 × stem + leaf) × leaf unit · outlier fences = Q1 − 1.5 × IQR and Q3 + 1.5 × IQR</div>

      <h2 id="example">Worked example</h2>
      <p>Data: 12, 15, 21, 24, 24, 28, 31, 33, 35, 36, 42, 47, 51 (leaf unit 1).</p>
      <table>
        <thead><tr><th>Stem</th><th>Leaf</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>2 5</td></tr>
          <tr><td>2</td><td>1 4 4 8</td></tr>
          <tr><td>3</td><td>1 3 5 6</td></tr>
          <tr><td>4</td><td>2 7</td></tr>
          <tr><td>5</td><td>1</td></tr>
        </tbody>
      </table>
      <p>Key: 2|4 = 24. There are 13 values, so the median is the 7th: <strong>31</strong>. The mode is 24 and the range is 51 − 12 = 39.</p>

      <h2 id="choosing">Choosing a leaf unit</h2>
      <ul>
        <li><strong>Whole numbers under 100:</strong> leaf unit 1 (stem = tens).</li>
        <li><strong>Hundreds:</strong> leaf unit 10, so 347 is 3|4 (rounded to 340).</li>
        <li><strong>Decimals:</strong> leaf unit 0.1, so 3.7 is 3|7.</li>
        <li>Aim for roughly 5–15 stems; split stems or change the unit if you have too few or too many.</li>
      </ul>

      <h2 id="vs">Stem-and-leaf plots vs histograms</h2>
      <p>Both show the shape of a distribution, but a stem-and-leaf plot keeps every original value, so you can read exact numbers, the median and the mode. Histograms work better for large data sets, where a stem plot&apos;s rows get too long.</p>
      <p>Find quartiles and a box plot with the <Link href="/five-number-summary-calculator/">five number summary calculator</Link>, measure spread with the <Link href="/standard-deviation-calculator/">standard deviation calculator</Link>, average your data with the <Link href="/average-calculator/">average calculator</Link> or the <Link href="/weighted-mean-calculator/">weighted mean calculator</Link>, or estimate a population mean with the <Link href="/confidence-interval-calculator/">confidence interval calculator</Link>. More <Link href="/category/math/">math calculators</Link>.</p>
    </>
  );
}
