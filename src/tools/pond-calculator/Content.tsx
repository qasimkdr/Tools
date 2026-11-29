import Link from "next/link";

/** Brief + competitor findings: docs/research/pond-calculator.md · research/pond-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the pond calculator</h2>
      <ol>
        <li>Pick feet or meters and the pond shape: rectangle, round, or oval/irregular.</li>
        <li>Enter the longest length (or diameter), widest width, maximum depth and, if the pond has shelves or slopes, its average depth.</li>
        <li>Set the liner overlap, pump turnover time and liner price to get the volume, liner size, pump flow and cost.</li>
      </ol>

      <h2 id="formula">Pond formulas</h2>
      <div className="formula">Volume (gal) = L × W × average depth × 7.48 (rectangle) · π/4 × D² × depth × 7.48 (round) · π/4 × L × W × depth × 7.48 (oval)<br />Liner = (L + 2 × max depth + 2 × overlap) × (W + 2 × max depth + 2 × overlap)<br />Pump flow (gal/h) = volume ÷ turnover hours · 1 US gal = 3.785 L</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Rectangle 10 × 8 × 3 ft:</strong> 240 cu ft × 7.48 = <strong>1,795 gal</strong>; liner 20 × 18 ft with 2 ft overlap; pump 898 gal/h for a 2-hour turnover.</li>
        <li><strong>Round, 10 ft across, 2 ft deep:</strong> π/4 × 100 × 2 = 157 cu ft = <strong>1,175 gal</strong>; liner 18 × 18 ft with 2 ft overlap.</li>
        <li><strong>Metric 3 × 2 × 0.8 m:</strong> 4.8 m³ = <strong>4,800 L</strong>; liner 5.6 × 4.6 m with 0.5 m overlap.</li>
      </ul>

      <h2 id="liners">Liner materials</h2>
      <table>
        <thead><tr><th>Liner</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>EPDM rubber</td><td>Flexible, fish-safe, long-lasting; the common choice</td></tr>
          <tr><td>PVC</td><td>Cheaper and lighter; less durable in sun and cold</td></tr>
          <tr><td>Preformed shell</td><td>Rigid set shapes; no liner sizing needed</td></tr>
        </tbody>
      </table>
      <h2 id="tips">Tips for building a pond</h2>
      <ul>
        <li><strong>Dig in steps:</strong> plant shelves around the edge make planting easier and give safer sides.</li>
        <li><strong>Underlay first:</strong> lay a protective underlayment (or old carpet or sand) under the liner so stones and roots can&apos;t puncture it.</li>
        <li><strong>Fill as you fold:</strong> let the water&apos;s weight press the liner into shape and smooth the folds while it fills.</li>
        <li><strong>Preformed ponds:</strong> dig the hole slightly larger than the shell, level it carefully, and backfill with sand while filling with water.</li>
        <li><strong>Trim last:</strong> wait a day or two after filling before cutting the overlap and finishing the edge.</li>
      </ul>
      <p>Treat water in a saltwater pool with the <Link href="/pool-salt-calculator/">pool salt calculator</Link>, work out irregular volumes with the <Link href="/volume-calculator/">volume calculator</Link>, excavated soil with the <Link href="/cubic-yard-calculator/">cubic yard calculator</Link>, or edging stone and sand with the <Link href="/gravel-and-stone-calculator/">gravel calculator</Link> and <Link href="/sand-calculator/">sand calculator</Link>. More <Link href="/category/construction/">home calculators</Link>.</p>
    </>
  );
}
