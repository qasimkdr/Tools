import Link from "next/link";

/** Brief + competitor findings: docs/research/cardiac-output-calculator.md · research/cardiac-output-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the cardiac output calculator</h2>
      <ol>
        <li>Pick a method: <strong>heart rate × stroke volume</strong>, <strong>EDV and ESV</strong> (end-diastolic and end-systolic volumes, e.g. from an echocardiogram), or <strong>Fick</strong> from oxygen measurements.</li>
        <li>Enter height and weight for body surface area, cardiac index and stroke volume index. Choose Mosteller or Du Bois.</li>
        <li>Read cardiac output with low/normal/high flags, the indexed values and every step of the working.</li>
      </ol>

      <h2 id="formula">Cardiac output formulas</h2>
      <div className="formula">CO (L/min) = HR × SV ÷ 1000 · SV = EDV − ESV · EF = SV ÷ EDV<br />Fick: CO = VO₂ ÷ [(CaO₂ − CvO₂) × 10], O₂ content = 1.34 × Hb × SO₂ + 0.003 × PO₂<br />CI = CO ÷ BSA · Mosteller BSA = √(cm × kg ÷ 3600)</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>HR × SV:</strong> 72 × 70 mL = 5,040 mL/min = <strong>5.04 L/min</strong>; BSA (175 cm, 75 kg) = 1.91 m², so CI = <strong>2.64 L/min/m²</strong>.</li>
        <li><strong>Volumes:</strong> EDV 120 mL − ESV 50 mL = SV 70 mL; EF = 58.3%; at 72 bpm, CO = 5.04 L/min.</li>
        <li><strong>Fick:</strong> CaO₂ = 1.34 × 15 × 0.98 + 0.003 × 95 = 19.98 mL/dL; CvO₂ = 1.34 × 15 × 0.75 + 0.003 × 40 = 15.20 mL/dL; with VO₂ 250 mL/min, CO = 250 ÷ 47.9 = <strong>5.22 L/min</strong>.</li>
      </ul>

      <h2 id="ranges">Typical resting adult values</h2>
      <table>
        <thead><tr><th>Measure</th><th>Typical range</th></tr></thead>
        <tbody>
          <tr><td>Cardiac output</td><td>4–8 L/min</td></tr>
          <tr><td>Cardiac index</td><td>2.5–4.0 L/min/m²</td></tr>
          <tr><td>Heart rate</td><td>60–100 bpm</td></tr>
          <tr><td>Stroke volume</td><td>60–100 mL</td></tr>
          <tr><td>Ejection fraction</td><td>about 55–70%</td></tr>
        </tbody>
      </table>
      <p>Ranges differ between references and change with age, fitness and activity; a value outside them isn&apos;t a diagnosis.</p>

      <h2 id="factors">What changes cardiac output</h2>
      <ul>
        <li><strong>Heart rate</strong>: exercise, fever and stress raise it.</li>
        <li><strong>Preload</strong>: how much the ventricle fills (more filling, larger stroke volume, up to a point).</li>
        <li><strong>Afterload</strong>: the pressure the heart pumps against; high blood pressure lowers stroke volume.</li>
        <li><strong>Contractility</strong>: how strongly the muscle squeezes.</li>
      </ul>
      <p>See exercise heart-rate zones with the <Link href="/target-heart-rate-calculator/">target heart rate calculator</Link>, check readings with the <Link href="/blood-pressure-by-age-calculator/">blood pressure by age calculator</Link>, or estimate energy use with the <Link href="/bmr-calculator/">BMR calculator</Link> and body composition with the <Link href="/body-fat-calculator/">body fat calculator</Link>. More <Link href="/category/health/">health calculators</Link>.</p>
    </>
  );
}
