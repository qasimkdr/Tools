import Link from "next/link";

/** Brief + competitor findings: docs/research/kd-calculator.md · research/kd-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the K/D calculator</h2>
      <ol>
        <li>Enter your kills, deaths and assists from your game&apos;s stats screen, and choose the KDA formula your game uses.</li>
        <li>Add matches, wins and losses for per-match averages, win rate and W/L ratio.</li>
        <li>Set a target K/D, and your usual kills and deaths per match, to see how many kills in a row or matches it takes to get there.</li>
      </ol>

      <h2 id="formula">K/D and KDA formulas</h2>
      <div className="formula">K/D = kills ÷ deaths · KDA = (kills + assists) ÷ deaths, or (kills + assists ÷ 2) ÷ deaths<br />Kills needed (no deaths) = target × deaths − kills<br />Matches needed = (target × deaths − kills) ÷ (kills per match − target × deaths per match)<br />Win rate = wins ÷ (wins + losses) · W/L ratio = wins ÷ losses · battle royale K/D = kills ÷ (matches − wins)</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>K/D:</strong> 40 kills, 20 deaths → 40 ÷ 20 = <strong>2.00</strong>.</li>
        <li><strong>KDA:</strong> with 10 assists → (40 + 10) ÷ 20 = <strong>2.50</strong>; the half-assist version gives (40 + 5) ÷ 20 = 2.25.</li>
        <li><strong>Target:</strong> to reach a 2.5 K/D from 40/20 you need 2.5 × 20 − 40 = <strong>10 kills</strong> without dying.</li>
        <li><strong>Win rate:</strong> 30 wins and 20 losses → 30 ÷ 50 = <strong>60%</strong>, a W/L ratio of 1.5.</li>
        <li><strong>Battle royale:</strong> games like Fortnite count only matches you didn&apos;t win as deaths: 120 kills in 50 matches with 5 wins → 120 ÷ 45 = <strong>2.67</strong>.</li>
      </ul>

      <h2 id="improve">How to improve your K/D</h2>
      <ul>
        <li><strong>Trade smarter:</strong> fight from cover and with teammates; avoid fights you can&apos;t win.</li>
        <li><strong>Play the objective with a plan:</strong> objective modes reward time on point, so pick safer routes.</li>
        <li><strong>Review deaths:</strong> most deaths repeat a few mistakes, such as wide peeks or poor positioning.</li>
        <li><strong>Watch per-match K/D:</strong> your lifetime ratio moves slowly; recent matches show whether you&apos;re improving.</li>
      </ul>
      <p>Work with any other ratio using the <Link href="/ratio-calculator/">ratio calculator</Link>, average your scores with the <Link href="/average-calculator/">average calculator</Link>, turn stats into percentages with the <Link href="/percent-calculator/">percent calculator</Link>, or pick teams with the <Link href="/random-number-generator/">random number generator</Link>. More <Link href="/category/everyday/">everyday calculators</Link>.</p>
    </>
  );
}
