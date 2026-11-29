import Link from "next/link";

/** Brief + competitor findings: docs/research/megawatt-calculator.md · research/megawatt-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the megawatt calculator</h2>
      <ol>
        <li><strong>Convert units:</strong> enter a power value and pick its unit to see it in megawatts and every other unit.</li>
        <li><strong>From volts & amps:</strong> choose single- or three-phase and enter voltage in kV, current and power factor to get real power in MW and apparent power in MVA.</li>
        <li><strong>MW to MWh & homes:</strong> enter a plant or load size, the hours and the capacity factor to get energy in MWh and kWh, yearly output and the number of average homes it matches.</li>
      </ol>

      <h2 id="formula">Megawatt formulas</h2>
      <div className="formula">1 MW = 1,000 kW = 1,000,000 W = 0.001 GW · 1 MW ≈ 1,341.02 hp ≈ 3,412,142 BTU/h<br />Single-phase: P (MW) = V × I × PF ÷ 10⁶ · Three-phase: P (MW) = √3 × V(line) × I × PF ÷ 10⁶<br />Energy (MWh) = MW × hours × capacity factor · Homes = yearly kWh ÷ kWh per home</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>kW to MW:</strong> a 2,500 kW turbine = 2,500 ÷ 1,000 = <strong>2.5 MW</strong>.</li>
        <li><strong>Three-phase feeder:</strong> 13.8 kV, 1,000 A, power factor 0.9: 1.732 × 13,800 × 1,000 × 0.9 = 21,512,071 W = <strong>21.51 MW</strong> (23.9 MVA).</li>
        <li><strong>Energy:</strong> a 5 MW load for 24 hours = <strong>120 MWh</strong> = 120,000 kWh.</li>
        <li><strong>Homes:</strong> 1 MW at a 25% capacity factor makes 1 × 8,760 × 0.25 = 2,190 MWh a year, about <strong>203 homes</strong> at 10,791 kWh each.</li>
      </ul>

      <h2 id="units">Power units compared</h2>
      <table>
        <thead><tr><th>Unit</th><th>In watts</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td>Kilowatt (kW)</td><td>1,000 W</td><td>Home appliances, EV chargers, rooftop solar</td></tr>
          <tr><td>Megawatt (MW)</td><td>1,000,000 W</td><td>Wind turbines, solar farms, factories, data centers</td></tr>
          <tr><td>Gigawatt (GW)</td><td>1,000,000,000 W</td><td>Large power stations, grid demand</td></tr>
          <tr><td>Horsepower (hp)</td><td>745.7 W</td><td>Engines and motors</td></tr>
          <tr><td>BTU per hour</td><td>0.29307 W</td><td>Heating and cooling equipment</td></tr>
          <tr><td>Ton of refrigeration</td><td>3,516.85 W</td><td>Chillers and large air conditioners (12,000 BTU/h)</td></tr>
        </tbody>
      </table>

      <h2 id="si-multiples">SI multiples of the watt and horsepower types</h2>
      <ul>
        <li><strong>SI multiples:</strong> 1 kW = 10³ W, 1 MW = 10⁶ W, 1 GW = 10⁹ W, 1 TW = 10¹² W. Each step up is 1,000 times bigger.</li>
        <li><strong>Mechanical (imperial) horsepower:</strong> 745.7 W, so 1 MW ≈ 1,341 hp.</li>
        <li><strong>Metric horsepower (PS, CV):</strong> 735.5 W, so 1 MW ≈ 1,360 PS.</li>
        <li><strong>Electrical horsepower:</strong> exactly 746 W, used for electric motor ratings; 1 MW ≈ 1,340 hp(E).</li>
        <li><strong>US customary:</strong> 1 MW ≈ 737,562 foot-pounds per second and 3.41 million BTU per hour.</li>
      </ul>

      <h2 id="capacity-factor">Why capacity factor matters</h2>
      <p>A plant&apos;s rating in MW is its maximum output. Real plants run below that because of weather, maintenance and demand. The capacity factor is actual yearly energy divided by what the plant would make at full power all year (MW × 8,760 hours). Comparing plants by MW alone can be misleading; compare yearly MWh instead.</p>

      <h2 id="mw-vs-mva">MW, MVA and power factor</h2>
      <p>MW is real power that does useful work. MVA is apparent power, the voltage times current a transformer or generator must carry. They are linked by the power factor: MW = MVA × PF. A 25 MVA transformer feeding a load at PF 0.9 delivers at most 22.5 MW.</p>
      <p>For smaller loads use the <Link href="/watts-to-amps-calculator/">watts to amps calculator</Link>, size batteries with the <Link href="/watt-hour-calculator/">watt-hour calculator</Link>, convert engine output with the <Link href="/horsepower-calculator/">horsepower calculator</Link>, size heating and cooling with the <Link href="/btu-calculator/">BTU calculator</Link>, or check circuits with the <Link href="/ohms-law-calculator/">Ohm&apos;s law calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
