import Link from "next/link";

/** Brief + competitor findings: docs/research/pool-shock-calculator.md · research/pool-shock-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the pool shock calculator</h2>
      <ol>
        <li>Enter your pool volume in gallons, or pick a shape and enter length, width and average depth.</li>
        <li>Choose a goal: raise free chlorine to a target, breakpoint chlorination (from your total and free chlorine readings) or CDC hyperchlorination after a fecal incident.</li>
        <li>Enter your free chlorine reading, pick the product you have (and its label strength if it differs), and read the dose in ounces, pounds, gallons or liters, plus the dose for every other product.</li>
      </ol>

      <h2 id="formula">Pool shock formula</h2>
      <div className="formula">Available chlorine (g) = gallons × 3.785 × ppm rise ÷ 1,000<br />Granular product (g) = chlorine (g) ÷ strength · liquid product (mL) = chlorine (g) ÷ (strength ÷ 100)<br />Breakpoint rise = 10 × (total chlorine − free chlorine) · volume (gal) = length × width × average depth × 7.48 (× 0.785 for round/oval)</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>A 32 × 16 ft pool with an average depth of 4.5 ft holds 32 × 16 × 4.5 × 7.48 = <strong>17,235 gallons</strong>.</li>
        <li>Free chlorine 2, total chlorine 3: combined chlorine is 1 ppm, so breakpoint needs a 10 ppm rise.</li>
        <li>Chlorine needed: 17,235 × 3.785 × 10 ÷ 1,000 = 652 g. With 65% cal-hypo: 652 ÷ 0.65 = 1,004 g = <strong>2.21 lb</strong>. With 12.5% liquid chlorine: 5,217 mL = <strong>1.38 gallons</strong>.</li>
      </ul>

      <h2 id="per-10000">Dose per 1 ppm per 10,000 gallons</h2>
      <table>
        <thead><tr><th>Product</th><th>Strength</th><th>Amount</th></tr></thead>
        <tbody>
          <tr><td>Calcium hypochlorite</td><td>65%</td><td>2.05 oz</td></tr>
          <tr><td>Calcium hypochlorite</td><td>73%</td><td>1.83 oz</td></tr>
          <tr><td>Dichlor</td><td>56%</td><td>2.38 oz</td></tr>
          <tr><td>Liquid chlorine</td><td>12.5%</td><td>10.2 fl oz</td></tr>
          <tr><td>Liquid chlorine</td><td>10%</td><td>12.8 fl oz</td></tr>
          <tr><td>Household bleach</td><td>6%</td><td>21.3 fl oz</td></tr>
        </tbody>
      </table>
      <p>Bleach labels usually give sodium hypochlorite by weight, which is close to, but not exactly, the available chlorine per volume used here; the difference is a few percent. Test after adding and top up if needed.</p>

      <h2 id="types">Types of pool shock</h2>
      <ul>
        <li><strong>Cal-hypo (65–73%):</strong> strong, inexpensive granules; adds calcium hardness. Pre-dissolve in a bucket of water if your product label says so, especially in vinyl pools.</li>
        <li><strong>Dichlor (56%):</strong> dissolves fast and is pH-neutral, but adds cyanuric acid, so it suits occasional use more than weekly shocking.</li>
        <li><strong>Liquid chlorine and bleach:</strong> no calcium or stabilizer added; loses strength in storage, so buy it fresh.</li>
        <li><strong>Non-chlorine shock (potassium monopersulfate):</strong> oxidizes swimmer waste without raising chlorine, but doesn&apos;t disinfect; dose it by the product label.</li>
      </ul>

      <h2 id="troubleshooting">Troubleshooting tips after a shock</h2>
      <ul>
        <li><strong>Still green:</strong> algae uses up chlorine fast. Brush, keep the pump running, retest the next morning and shock again if free chlorine has dropped; very high cyanuric acid makes this much harder.</li>
        <li><strong>Cloudy after shock:</strong> often dead algae or debris the filter hasn&apos;t caught yet, or high pH or calcium (cal-hypo raises calcium). Run the filter, clean or backwash it, and check pH and hardness.</li>
        <li><strong>Shock not working:</strong> check that the product isn&apos;t old (liquid chlorine loses strength in storage), that you shocked in the evening, and that pH is in range.</li>
        <li><strong>Two shocks in a row:</strong> you can repeat once you&apos;ve retested and know how far free chlorine fell; dose the gap from the new reading rather than doubling blindly.</li>
      </ul>

      <h2 id="safety">Safety</h2>
      <ul>
        <li>Never mix chlorine products with each other or with acids, and store them apart, dry and cool.</li>
        <li>Wear gloves and eye protection; add the chemical to water, never water to the chemical.</li>
        <li>Keep swimmers out until chlorine is back to your normal range.</li>
      </ul>
      <p>Check salt levels for a saltwater system with the <Link href="/pool-salt-calculator/">pool salt calculator</Link>, work out irregular tank or spa volumes with the <Link href="/volume-calculator/">volume calculator</Link>, order fill or gravel around the pool with the <Link href="/cubic-yard-calculator/">cubic yard calculator</Link>, or check solution strength with the <Link href="/molarity-calculator/">molarity calculator</Link>. More <Link href="/category/construction/">home calculators</Link>.</p>
    </>
  );
}
