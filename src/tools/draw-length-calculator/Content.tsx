import Link from "next/link";

/** Brief + competitor findings: docs/research/draw-length-calculator.md · research/draw-length-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the draw length calculator</h2>
      <ol>
        <li>Pick inches or centimeters, then a method. <strong>Wingspan</strong> is the most reliable estimate; <strong>height</strong> is a quick fallback; <strong>measured at full draw</strong> uses the distance from the string to the bow&apos;s pivot point.</li>
        <li>Enter the measurement and your bow type. Add your height on the wingspan method to compare the two.</li>
        <li>Read the draw length rounded to the nearest half inch, the typical arrow length and the step-by-step working.</li>
      </ol>

      <h2 id="measure">How to measure your wingspan</h2>
      <ol>
        <li>Stand straight with your back to a wall and your arms out at shoulder height, palms facing forward.</li>
        <li>Don&apos;t stretch; keep your arms relaxed and level.</li>
        <li>Have a helper measure from the tip of one middle finger to the other, across your back or along the wall.</li>
      </ol>

      <h2 id="formula">Draw length formulas</h2>
      <div className="formula">Draw length ≈ wingspan ÷ 2.5 · rougher: height ÷ 2.5<br />AMO draw length = string-to-pivot-point distance at full draw + 1.75 in<br />Arrow length ≈ draw length + 1 in (compound) or + 2 in (recurve / longbow)</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Wingspan 70 in:</strong> 70 ÷ 2.5 = <strong>28 in</strong>; compound arrows about 29 in.</li>
        <li><strong>Wingspan 180 cm:</strong> 180 ÷ 2.54 = 70.9 in; ÷ 2.5 = 28.35 → <strong>28.5 in</strong> (72.4 cm).</li>
        <li><strong>Measured:</strong> 26.25 in from string to pivot point + 1.75 = <strong>28 in</strong>.</li>
      </ul>

      <h2 id="check">Check it at full draw</h2>
      <ul>
        <li>The string touches the tip of your nose and the corner of your mouth.</li>
        <li>Your bow arm is slightly bent, not locked straight.</li>
        <li>Your drawing elbow lines up behind the arrow.</li>
      </ul>
      <p>A pro shop can confirm your draw length with a draw-length arrow and set up your bow. Then estimate arrow speed with the <Link href="/arrow-speed-calculator/">arrow speed calculator</Link>. Wingspan matters in other sports too: see the <Link href="/dunk-calculator/">dunk calculator</Link>, or check proportions with the <Link href="/height-calculator/">height calculator</Link>. Training hard? Use the <Link href="/target-heart-rate-calculator/">target heart rate calculator</Link>. More <Link href="/category/education/">sports and education calculators</Link>.</p>
    </>
  );
}
