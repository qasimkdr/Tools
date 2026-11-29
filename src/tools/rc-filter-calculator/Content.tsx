import Link from "next/link";

/** Brief + competitor findings: docs/research/rc-filter-calculator.md · research/rc-filter-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the RC filter calculator</h2>
      <ol>
        <li>Choose low-pass or high-pass, and what to solve for: the cutoff frequency, the resistor or the capacitor.</li>
        <li>Enter the known values with their units (Ω, kΩ, MΩ; pF, nF, µF, mF; Hz, kHz, MHz).</li>
        <li>Optionally enter a frequency to see the gain and phase there, and the number of identical buffered stages. Read the result, time constant and Bode plot.</li>
      </ol>

      <h2 id="formula">RC filter formulas</h2>
      <div className="formula">f<sub>c</sub> = 1 ÷ (2πRC) · R = 1 ÷ (2π f<sub>c</sub> C) · C = 1 ÷ (2π f<sub>c</sub> R) · τ = RC<br />Low-pass: |H| = 1 ÷ √(1 + (f/f<sub>c</sub>)²), phase = −atan(f/f<sub>c</sub>)<br />High-pass: |H| = (f/f<sub>c</sub>) ÷ √(1 + (f/f<sub>c</sub>)²), phase = 90° − atan(f/f<sub>c</sub>)</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Cutoff:</strong> R = 1 kΩ, C = 1 µF → 1 ÷ (2π × 1,000 × 10⁻⁶) = <strong>159.2 Hz</strong>, τ = 1 ms.</li>
        <li><strong>Capacitor:</strong> 1 kHz with R = 10 kΩ → C = 1 ÷ (2π × 1,000 × 10,000) = <strong>15.92 nF</strong> (use 15 nF or 16 nF).</li>
        <li><strong>Attenuation:</strong> that 159.2 Hz low-pass at 1,592 Hz (10 × f<sub>c</sub>) passes 0.0995 of the signal: <strong>−20 dB</strong>, phase −84.3°.</li>
      </ul>

      <h2 id="circuits">Low-pass vs high-pass RC circuits</h2>
      <table>
        <thead><tr><th>Filter</th><th>Series part</th><th>Part to ground</th><th>Passes</th></tr></thead>
        <tbody>
          <tr><td>Low-pass</td><td>Resistor</td><td>Capacitor</td><td>Below f<sub>c</sub></td></tr>
          <tr><td>High-pass</td><td>Capacitor</td><td>Resistor</td><td>Above f<sub>c</sub></td></tr>
        </tbody>
      </table>
      <p>Common uses: smoothing noise on sensor and PWM signals (low-pass), blocking DC and removing hum below the audio band (high-pass), and debouncing switches.</p>
      <p>Work out voltages and currents with the <Link href="/ohms-law-calculator/">Ohm&apos;s law calculator</Link>, power with the <Link href="/watts-to-amps-calculator/">watts to amps calculator</Link>, cable sizes with the <Link href="/wire-size-calculator/">wire size calculator</Link>, or tiny component values with the <Link href="/scientific-notation-calculator/">scientific notation calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
