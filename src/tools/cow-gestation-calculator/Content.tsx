import Link from "next/link";

/** Brief + competitor findings: docs/research/cow-gestation-calculator.md · research/cow-gestation-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the cow gestation calculator</h2>
      <ol>
        <li>Pick the breed (or keep the 283-day average) and, if you track it, enter your herd&apos;s own gestation length.</li>
        <li><strong>Calving date:</strong> enter the AI or bull-exposure date for the due date, likely window and a pregnancy timeline. Choose Dairy to add the dry-off date.</li>
        <li><strong>Breeding date:</strong> enter a target calving date to see when to breed. <strong>Breeding season:</strong> enter bull-in and bull-out dates for the calving season by 21-day period. <strong>Whole herd:</strong> paste names and dates for a sorted list and CSV.</li>
      </ol>

      <h2 id="formula">Cow gestation formula</h2>
      <div className="formula">Calving date = breeding date + gestation length (283 days average)<br />Breeding date = target calving date − gestation length<br />Calving season = (bull in + gestation) to (bull out + gestation) · rebreed for a 365-day interval within 365 − gestation days of calving</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Average:</strong> bred May 1, 2026 + 283 days = <strong>February 8, 2027</strong>.</li>
        <li><strong>Brahman:</strong> the same date + 293 days = February 18, 2027.</li>
        <li><strong>Season:</strong> bull in May 1, out July 3 (63 days): calves from February 8 to April 12, 2027.</li>
        <li><strong>Reverse:</strong> to calve March 1, 2027, breed about 283 days earlier, on May 22, 2026.</li>
      </ul>

      <h2 id="breeds">Gestation length by breed</h2>
      <table>
        <thead><tr><th>Breed</th><th>Average gestation</th></tr></thead>
        <tbody>
          <tr><td>Holstein</td><td>281 days</td></tr>
          <tr><td>Angus</td><td>282 days</td></tr>
          <tr><td>Jersey</td><td>283 days</td></tr>
          <tr><td>Hereford</td><td>284 days</td></tr>
          <tr><td>Simmental</td><td>289 days</td></tr>
          <tr><td>Charolais</td><td>290 days</td></tr>
          <tr><td>Limousin</td><td>291 days</td></tr>
          <tr><td>Brahman</td><td>293 days</td></tr>
        </tbody>
      </table>
      <p>Published averages vary by a few days between sources and herds, so your own records are the best guide.</p>

      <h2 id="calving-prep">Getting ready for calving</h2>
      <ul>
        <li>Check body condition in the last trimester; thin cows have weaker calves and take longer to rebreed.</li>
        <li>Have a clean, dry calving area, a calving kit and your vet&apos;s number ready two weeks before the due date.</li>
        <li>Signs of calving include a filling udder, relaxed tailhead ligaments and restlessness; know when to call for help if labor stalls.</li>
      </ul>
      <p>Planning other livestock? Use the <Link href="/goat-gestation-calculator/">goat gestation calculator</Link>, <Link href="/sheep-gestation-calculator/">sheep gestation calculator</Link> or <Link href="/horse-gestation-calculator/">horse gestation calculator</Link>. Count any number of days with the <Link href="/days-from-today/">days from today calculator</Link> or the <Link href="/date-difference-calculator/">date difference calculator</Link>. More <Link href="/category/everyday/">everyday calculators</Link>.</p>
    </>
  );
}
