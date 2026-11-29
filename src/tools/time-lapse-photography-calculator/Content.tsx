import Link from "next/link";

/** Brief + competitor findings: docs/research/time-lapse-photography-calculator.md · research/time-lapse-photography-calculator/report.md */
export default function Content() {
  return (
    <>
      <h2 id="how-to-use">How to use the time-lapse calculator</h2>
      <ol>
        <li><strong>Interval:</strong> enter how long the event lasts and the clip length you want.</li>
        <li><strong>Clip length:</strong> enter how long you&apos;ll shoot and your interval.</li>
        <li><strong>Shooting time:</strong> enter the clip length and interval to see how long to run the camera. Pick the frame rate and file size for photo count, speed-up and storage.</li>
      </ol>

      <h2 id="formula">Time-lapse formulas</h2>
      <div className="formula">Photos = clip length (s) × fps · interval = event duration (s) ÷ photos<br />Clip length = shooting time ÷ interval ÷ fps · shooting time = photos × interval<br />Speed-up = interval × fps · storage = photos × file size</div>

      <h2 id="example">Worked examples</h2>
      <ul>
        <li><strong>Sunset to night, 4 hours, 45 s clip at 24 fps:</strong> 1,080 photos → interval 14,400 ÷ 1,080 = <strong>13.3 s</strong>; 25 MB RAW files need 27 GB.</li>
        <li><strong>2 hours at 5 s, 24 fps:</strong> 1,440 photos → <strong>60 s</strong> of video, 120× speed-up.</li>
        <li><strong>30 s clip at 30 fps, 2 s interval:</strong> 900 photos → shoot for <strong>30 minutes</strong>.</li>
      </ul>

      <h2 id="tips">Time-lapse tips</h2>
      <ul>
        <li>Use manual exposure, focus and white balance to avoid flicker, or a gradual-exposure method for sunsets.</li>
        <li>Mount the camera on a sturdy tripod and turn off image stabilization.</li>
        <li>Shorter intervals give smoother motion for fast subjects; longer intervals suit slow changes.</li>
        <li>Use a full battery or external power for long shoots and check card space first.</li>
      </ul>
      <p>Work with video timings in the <Link href="/timecode-calculator/">timecode calculator</Link>, add up shooting sessions with the <Link href="/hours-calculator/">hours calculator</Link>, plan frame sizes with the <Link href="/aspect-ratio-calculator/">aspect ratio calculator</Link>, or convert rates with the <Link href="/speed-calculator/">speed calculator</Link>. More <Link href="/category/science/">science calculators</Link>.</p>
    </>
  );
}
