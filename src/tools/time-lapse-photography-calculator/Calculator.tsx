"use client";
import { Field, ResultCard, Segmented, Stat } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { clipFor, eventFor, frames, intervalFor, speedUp, storageGB } from "@/lib/timelapse";

const r = (x: number, d = 1) => (Number.isFinite(x) ? (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("en-US") : "–");
const hms = (sec: number) => { if (!Number.isFinite(sec)) return "–"; const s = Math.round(sec), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h} h ${m} min${x ? ` ${x} s` : ""}` : m ? `${m} min ${x} s` : `${x} s`; };
const FPS = [24, 25, 30, 60];

export default function TimeLapseCalculator() {
  const [s, set] = useUrlState({ m: "interval", eh: "4", em: "0", cs: "45", fps: "24", iv: "5", mb: "25" });
  const mode = (["interval", "clip", "event"].includes(s.m) ? s.m : "interval") as "interval" | "clip" | "event";
  const eventSec = (Number(s.eh) || 0) * 3600 + (Number(s.em) || 0) * 60;
  const clip = Number(s.cs), fps = Number(s.fps), iv = Number(s.iv), mb = Number(s.mb);
  let err: string | null = !(fps > 0 && fps <= 240) ? "Enter the video frame rate (24, 25, 30 or 60 fps are common)." : null;
  let nFrames = NaN, interval = NaN, ev = NaN, clipLen = NaN;
  if (!err && mode === "interval") { err = !(eventSec > 0) ? "Enter how long the event lasts." : !(clip > 0) ? "Enter the clip length you want." : null; nFrames = frames(clip, fps); interval = intervalFor(eventSec, nFrames); ev = eventSec; clipLen = clip; }
  if (!err && mode === "clip") { err = !(eventSec > 0) ? "Enter how long you'll shoot." : !(iv > 0) ? "Enter the interval between shots." : null; nFrames = Math.floor(eventSec / iv); interval = iv; ev = eventSec; clipLen = nFrames / fps; }
  if (!err && mode === "event") { err = !(clip > 0) ? "Enter the clip length you want." : !(iv > 0) ? "Enter the interval between shots." : null; nFrames = frames(clip, fps); interval = iv; ev = eventFor(nFrames, iv); clipLen = clip; }
  const main = mode === "interval" ? `${r(interval, 2)} s` : mode === "clip" ? `${r(clipLen, 1)} s` : hms(ev);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Time-lapse calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("m", v)} options={[{ id: "interval", label: "Interval" }, { id: "clip", label: "Clip length" }, { id: "event", label: "Shooting time" }]} />
          {mode !== "event" && <div className="grid grid-cols-2 gap-3">
            <Field id="eh" label={mode === "interval" ? "Event duration: hours" : "Shooting time: hours"} value={s.eh} onChange={(v) => set("eh", v)} min={0} />
            <Field id="em" label="+ minutes" value={s.em} onChange={(v) => set("em", v)} min={0} />
          </div>}
          <div className="grid grid-cols-2 gap-3">
            {mode !== "clip" && <Field id="cs" label="Clip length" suffix="s" value={s.cs} onChange={(v) => set("cs", v)} min={0} hint="Length of the final video" />}
            {mode !== "interval" && <Field id="iv" label="Interval between shots" suffix="s" value={s.iv} onChange={(v) => set("iv", v)} min={0} />}
            <div><label htmlFor="fps" className="label">Video frame rate</label><select id="fps" className="field" value={s.fps} onChange={(e) => set("fps", e.target.value)}>{FPS.map((x) => <option key={x} value={x}>{x} fps</option>)}</select></div>
            <Field id="mb" label="File size per photo" suffix="MB" value={s.mb} onChange={(v) => set("mb", v)} min={0} hint="RAW often 20–60 MB; check your camera" />
          </div>
        </form>
        <ResultCard error={err} label={mode === "interval" ? "Shoot one photo every" : mode === "clip" ? "Final clip length" : "Shooting time needed"} value={err ? "–" : <span data-testid="out">{main}</span>}>
          {!err && <>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Photos (frames)" v={<span data-testid="frames">{r(nFrames, 0)}</span>} />
              <Stat k="Interval" v={`${r(interval, 2)} s`} />
              <Stat k="Shooting time" v={hms(ev)} />
              <Stat k="Clip length" v={`${r(clipLen, 1)} s at ${fps} fps`} />
              <Stat k="Speed-up" v={<span data-testid="speed">{r(speedUp(interval, fps), 0)}×</span>} />
              <Stat k="Memory card space" v={<span data-testid="gb">{mb > 0 ? `${r(storageGB(nFrames, mb), 1)} GB` : "–"}</span>} />
            </dl>
            <details className="mt-3" open>
              <summary className="cursor-pointer text-sm font-semibold">Step by step</summary>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm" data-testid="steps">
                {mode !== "clip" && <li>Photos = clip length × fps = {clip} × {fps} = {r(nFrames, 0)}</li>}
                {mode === "interval" && <li>Interval = event ÷ photos = {r(eventSec, 0)} s ÷ {r(nFrames, 0)} = {r(interval, 2)} s</li>}
                {mode === "clip" && <><li>Photos = shooting time ÷ interval = {r(eventSec, 0)} ÷ {iv} = {r(nFrames, 0)}</li><li>Clip = photos ÷ fps = {r(nFrames, 0)} ÷ {fps} = {r(clipLen, 1)} s</li></>}
                {mode === "event" && <li>Shooting time = photos × interval = {r(nFrames, 0)} × {iv} s = {hms(ev)}</li>}
                <li>Speed-up = interval × fps = {r(interval, 2)} × {fps} = {r(speedUp(interval, fps), 0)}× real time</li>
              </ol>
            </details>
            <p className="mt-3 text-xs subtle">Make sure the exposure time is shorter than the interval, and that your battery and card can last the whole shoot.</p>
          </>}
        </ResultCard>
      </div>
      {!err && <div>
        <h2 className="text-base font-semibold">Clip length for other intervals ({hms(ev)} of shooting, {fps} fps)</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="table">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Interval</th><th className="px-3">Photos</th><th className="px-3">Clip length</th><th className="px-3">Speed-up</th></tr></thead>
            <tbody>{[1, 2, 3, 5, 10, 15, 30, 60].map((x) => { const n = Math.floor(ev / x); return <tr key={x} className="border-t border-[var(--border)]"><td className="px-3 py-1">{x} s</td><td className="px-3">{r(n, 0)}</td><td className="px-3">{r(clipFor(ev, x, fps), 1)} s</td><td className="px-3">{x * fps}×</td></tr>; })}</tbody>
          </table>
        </div>
      </div>}
    </div>
  );
}
