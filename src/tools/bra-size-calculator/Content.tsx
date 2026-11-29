import Link from "next/link";

/** Brief + competitor findings: docs/research/bra-size-calculator.md · research/bra-size-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the bra size calculator</h2>
      <ol>
        <li>Wear an unpadded bra or none and stand straight with your arms down.</li>
        <li>Measure your <strong>underbust</strong>: snug and level around your ribcage, just under the bust. Then measure your <strong>bust</strong>: loosely around the fullest part, keeping the tape level.</li>
        <li>Enter both in inches or centimeters to see your US, UK and EU size, the working and your sister sizes.</li>
      </ol>

      <h2 id="formula">Bra size formula</h2>
      <div className="formula">Band = underbust rounded to the nearest even inch<br />Cup = bust − band (inches): &lt;1 = AA, 1 = A, 2 = B, 3 = C, 4 = D, 5 = DD, 6 = DDD/F (US) or E (UK) …<br />EU band = 70 + (US band − 32) × 2.5 (cm) · EU cups: A, B, C, D, E (= UK DD), F (= UK E) …</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Underbust 32 in, bust 36 in:</strong> band 32; 36 − 32 = 4 in → D. Size <strong>32D</strong> (UK 32D, EU 70D).</li>
        <li><strong>Underbust 33 in, bust 38 in:</strong> 33 rounds up to band 34; 38 − 34 = 4 in → <strong>34D</strong>, sister sizes 32DD and 36C.</li>
        <li><strong>Metric, underbust 76 cm, bust 89 cm:</strong> 29.9 in → band 30; 35.0 − 30 = 5 in → <strong>30DD</strong> (UK 30DD, EU 65E).</li>
      </ul>

      <h2 id="band-chart">Band size conversion</h2>
      <table>
        <thead><tr><th>US / UK band</th><th>EU band</th><th>Underbust (in)</th></tr></thead>
        <tbody>
          <tr><td>30</td><td>65</td><td>29–30</td></tr>
          <tr><td>32</td><td>70</td><td>31–32</td></tr>
          <tr><td>34</td><td>75</td><td>33–34</td></tr>
          <tr><td>36</td><td>80</td><td>35–36</td></tr>
          <tr><td>38</td><td>85</td><td>37–38</td></tr>
          <tr><td>40</td><td>90</td><td>39–40</td></tr>
        </tbody>
      </table>

      <h2 id="tips">Measuring and fitting tips</h2>
      <ul>
        <li>Measure in front of a mirror so you can check the tape is level at the back.</li>
        <li>Re-measure every year or after weight change, pregnancy or breastfeeding.</li>
        <li>A band that rides up at the back is too loose; try one band size smaller (and one cup up).</li>
        <li>Gaping cups mean the cup is too big or the shape doesn&apos;t suit you; spilling means it&apos;s too small.</li>
      </ul>
      <p>Track body changes with the <Link href="/body-fat-calculator/">body fat calculator</Link> or the <Link href="/bmi-women-calculator/">BMI calculator for women</Link>, convert your height with the <Link href="/height-calculator/">height calculator</Link>, or sew your own clothes with the <Link href="/circle-skirt-calculator/">circle skirt calculator</Link>. More <Link href="/category/health/">health calculators</Link>.</p>
    </>
  );
}
