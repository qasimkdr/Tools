import Link from "next/link";

/** Brief + competitor findings: docs/research/cake-pricing-calculator.md · research/cake-pricing-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the cake pricing calculator</h2>
      <ol>
        <li>Enter your ingredient cost as a total, or itemize it: package price, package size and the amount the recipe uses for each ingredient.</li>
        <li>Add decorations, packaging, overhead, your hours and hourly wage, and delivery (base fee, miles × your rate) plus any setup fee.</li>
        <li>Choose markup or margin and your profit percentage, then pick the pan size, or list tier sizes for a tiered cake, to see servings and the price per slice.</li>
      </ol>

      <h2 id="formula">Cake pricing formula</h2>
      <div className="formula">Cost = ingredients + decorations + packaging + overhead + (hours × hourly wage) + delivery<br />Price (markup) = cost × (1 + markup) · Price (margin) = cost ÷ (1 − margin)<br />Price per serving = price ÷ servings · servings ≈ top area ÷ 3 sq in (party) or 2 sq in (wedding)</div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>Materials: $18 ingredients + $7 decorations + $5 box = $30; overhead 10% = $3.</li>
        <li>Labor: 4 hours × $20 = $80. Total cost = $30 + $3 + $80 = <strong>$113</strong>.</li>
        <li>30% markup: $113 × 1.3 = <strong>$146.90</strong>, a profit of $33.90. A 30% margin instead: $113 ÷ 0.7 = $161.43.</li>
        <li>Servings: an 8-inch round has π × 4² = 50.3 sq in, about 16 party slices, so $146.90 ÷ 16 = <strong>$9.18 per slice</strong>.</li>
      </ul>

      <h2 id="what-to-include">What to include in a cake price</h2>
      <table>
        <thead><tr><th>Cost</th><th>Examples</th></tr></thead>
        <tbody>
          <tr><td>Ingredients</td><td>Flour, sugar, butter, eggs, chocolate, fruit, fillings, frosting</td></tr>
          <tr><td>Decorations</td><td>Fondant, sprinkles, toppers, fresh flowers, edible prints</td></tr>
          <tr><td>Packaging</td><td>Cake board, box, dowels, ribbon, labels</td></tr>
          <tr><td>Overhead</td><td>Oven energy, water, cleaning, pan wear, licences, insurance</td></tr>
          <tr><td>Labor</td><td>Shopping, baking, cooling, decorating, packing, cleanup, client messages</td></tr>
          <tr><td>Delivery</td><td>Fuel or mileage and travel time, setup at the venue</td></tr>
        </tbody>
      </table>
      <p>Cost each ingredient by the amount used: if a 2-lb bag of butter costs $10 and the recipe uses half a pound, that&apos;s $2.50. The <Link href="/sourdough-calculator/">sourdough calculator</Link> shows the same baker&apos;s-percentage thinking for bread.</p>

      <h2 id="tips">Cake pricing strategy: tips for home bakers</h2>
      <ul>
        <li><strong>Price the work, not the size.</strong> A small cake with sugar flowers can take longer than a large plain sheet cake.</li>
        <li><strong>Set a minimum order.</strong> Fixed time for shopping, setup and cleanup makes very small orders unprofitable.</li>
        <li><strong>Quote per serving for big events.</strong> It makes tiered cakes easy to compare and scale.</li>
        <li><strong>Review prices when ingredient costs rise.</strong> Re-run the numbers a few times a year, and use the <Link href="/markup-calculator/">markup calculator</Link> or <Link href="/discount-calculator/">discount calculator</Link> for promotions.</li>
        <li><strong>Check local rules.</strong> Many places have cottage food laws that limit what you can sell from a home kitchen.</li>
      </ul>
      <p>Work out shares with the <Link href="/percent-calculator/">percent calculator</Link> or split a group order with the <Link href="/split-calculator/">split calculator</Link>. More <Link href="/category/everyday/">everyday calculators</Link>.</p>
    </>
  );
}
