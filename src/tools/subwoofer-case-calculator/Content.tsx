import Link from "next/link";

/** Brief + competitor findings: docs/research/subwoofer-case-calculator.md · research/subwoofer-case-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the subwoofer box calculator</h2>
      <ol>
        <li>Choose imperial or metric, then enter the box&apos;s outside width, height, depth and the board thickness.</li>
        <li>Enter the sub&apos;s displacement (from its spec sheet), the number of subs and any bracing volume.</li>
        <li>For a ported box, pick a round or slot port, its size and count, and the tuning frequency. Read the net volume, port length, port volume and cut list. Add cone area and Xmax to see port air speed.</li>
        <li>Don&apos;t have a box yet? Switch to <strong>Box size from speaker specs</strong> and enter Vas, Qts and Fs.</li>
      </ol>

      <h2 id="formula">Subwoofer box formulas</h2>
      <div className="formula">Gross volume = (W − 2t)(H − 2t)(D − 2t) · ft³ = in³ ÷ 1,728 · L = cm³ ÷ 1,000<br />Net volume = gross − driver displacement − bracing − port volume<br />Port: L<sub>eff</sub> = c²·A ÷ (4π²·F<sub>b</sub>²·V<sub>b</sub>), physical length = L<sub>eff</sub> − k·D (k = 0.732 one flanged end, 0.85 both)<br />Sealed: V<sub>b</sub> = V<sub>as</sub> ÷ ((Q<sub>tc</sub>/Q<sub>ts</sub>)² − 1) · Ported (Keele): V<sub>b</sub> = 15·V<sub>as</sub>·Q<sub>ts</sub><sup>2.87</sup>, F<sub>b</sub> = 0.42·F<sub>s</sub>·Q<sub>ts</sub><sup>−0.9</sup></div>

      <h2 id="example">Worked example</h2>
      <ul>
        <li>Box 32 × 15 × 15 in, 0.75 in MDF: inside 30.5 × 13.5 × 13.5 = 5,558.6 in³ = <strong>3.22 ft³</strong>.</li>
        <li>Minus a 0.1 ft³ sub: 3.12 ft³ before the port.</li>
        <li>4 in round port at 34 Hz: effective length ≈ 9.5 in, minus 0.732 × 4 = 2.9 in end correction → <strong>6.5 in</strong>; the port takes 0.05 ft³, leaving a net <strong>3.07 ft³</strong>.</li>
        <li>Swap in a 2 × 13.5 in slot: the larger area needs about <strong>17.7 in</strong> of length, leaving 2.84 ft³.</li>
      </ul>

      <h2 id="port-tips">Port design tips</h2>
      <ul>
        <li><strong>Port area:</strong> too small and the air chuffs (port noise) at high power; too big and the port becomes too long to fit. Add Sd and Xmax to check peak air speed; about 17 m/s is a commonly cited ceiling before chuffing.</li>
        <li><strong>Wedge boxes:</strong> for trunks and behind-seat boxes with a sloped face, choose Wedge and enter the top and bottom depths; the inside volume uses their average.</li>
        <li><strong>Clearance:</strong> a common rule is to keep at least one port diameter (or slot width) between the port&apos;s inner end and any wall.</li>
        <li><strong>Flares:</strong> flared ends reduce noise; both ends flanged use the 0.85 end correction.</li>
        <li><strong>Build tight:</strong> glue and screw every joint and seal it; air leaks detune a ported box and soften a sealed one.</li>
      </ul>

      <h2 id="sealed-vs-ported">Sealed vs ported at a glance</h2>
      <table>
        <thead><tr><th></th><th>Sealed</th><th>Ported</th></tr></thead>
        <tbody>
          <tr><td>Box size</td><td>Smaller</td><td>Larger</td></tr>
          <tr><td>Output near tuning</td><td>Lower</td><td>Higher</td></tr>
          <tr><td>Sound</td><td>Tight, accurate</td><td>Louder, deeper</td></tr>
          <tr><td>Tolerance of errors</td><td>Forgiving</td><td>Needs accurate volume and port</td></tr>
        </tbody>
      </table>
      <p>Estimate board needed with the <Link href="/board-foot-calculator/">board foot calculator</Link>, check odd-shaped spaces with the <Link href="/volume-calculator/">volume calculator</Link>, size amplifier power wire with the <Link href="/wire-size-calculator/">wire size calculator</Link>, or check current draw with the <Link href="/watts-to-amps-calculator/">watts to amps calculator</Link> and impedance with the <Link href="/ohms-law-calculator/">Ohm&apos;s law calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
