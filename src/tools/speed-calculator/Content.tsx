import Link from "next/link";

/** Brief + competitor findings: docs/research/speed-calculator.md · research/speed-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the speed calculator</h2>
      <ol>
        <li>Choose what to solve for: speed, distance or time.</li>
        <li>Enter the other two values with their units; time can be h:mm:ss, mm:ss, a number of minutes or hours like 1.5h.</li>
        <li>Read the answer in every common unit plus pace. Add a start time for the arrival time, or switch to <strong>Average speed</strong> to combine several legs.</li>
      </ol>

      <h2 id="formula">Speed, distance and time formulas</h2>
      <div className="formula">Speed = distance ÷ time · distance = speed × time · time = distance ÷ speed<br />Average speed = total distance ÷ total time · pace = time ÷ distance<br />1 mph = 1.609344 km/h · 1 m/s = 3.6 km/h · 1 knot = 1.852 km/h</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Speed:</strong> 300 km in 5 h → <strong>60 km/h</strong> (37.28 mph, 16.67 m/s).</li>
        <li><strong>Distance:</strong> 65 mph for 3:30:00 → <strong>227.5 miles</strong>.</li>
        <li><strong>Time:</strong> 240 km at 80 km/h → <strong>3:00:00</strong>; leaving at 09:15 you arrive at 12:15.</li>
        <li><strong>Average:</strong> 60 km in 1 h plus 60 km in 30 min → 120 km ÷ 1.5 h = <strong>80 km/h</strong>.</li>
      </ul>

      <h2 id="triangle">The speed–distance–time triangle</h2>
      <p>Write D on top and S and T underneath. Cover the value you want: D = S × T, S = D ÷ T, T = D ÷ S. The only trap is units: convert minutes to hours (divide by 60) before using mph or km/h.</p>

      <h2 id="tips">Tips for accurate answers</h2>
      <ul>
        <li><strong>Match the units:</strong> km with km/h and hours; miles with mph. The calculator converts for you, but by hand convert minutes to hours first (45 min = 0.75 h).</li>
        <li><strong>Average over the whole trip:</strong> include stops in the time if you want real door-to-door speed.</li>
        <li><strong>Use pace for running:</strong> runners plan by minutes per km or mile; speed and pace are two views of the same number.</li>
      </ul>

      <h2 id="velocity">Speed vs velocity</h2>
      <p>Speed is how fast something moves, a number only. Velocity is speed in a given direction, so it can change even at a constant speed (driving around a bend). Over a round trip back to the start, average velocity is zero but average speed is not.</p>
      <p>Turn walking distance into steps with the <Link href="/steps-to-miles-calculator/">steps to miles calculator</Link>, time a drag run with the <Link href="/quarter-mile-calculator/">quarter mile calculator</Link>, add up journey times with the <Link href="/hours-calculator/">hours calculator</Link>, or check aircraft performance with the <Link href="/density-altitude-calculator/">density altitude calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
