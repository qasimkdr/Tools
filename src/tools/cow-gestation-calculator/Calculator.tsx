"use client";
import { Field, ResultCard, Segmented, Stat, downloadCsv } from "@/components/calc/ui";
import { useUrlState } from "@/lib/useUrlState";
import { useToday } from "@/lib/useToday";
import { addDays, diffDays, fmtLong, fmtShort, parseISO, toISO } from "@/lib/date";

/** Average gestation by breed (Western Livestock Journal table, reprinted by National Beef Wire); 283 days overall. */
const BREEDS: [string, string, number][] = [
  ["avg", "All breeds / unknown (283 days)", 283], ["angus", "Angus (282)", 282], ["hereford", "Hereford (284)", 284], ["holstein", "Holstein (281)", 281],
  ["jersey", "Jersey (283)", 283], ["simmental", "Simmental (289)", 289], ["charolais", "Charolais (290)", 290], ["limousin", "Limousin (291)", 291], ["brahman", "Brahman (293)", 293],
];
const iso = /^\d{4}-\d{2}-\d{2}$/;

export default function CowGestationCalculator({ buildISO }: { buildISO: string }) {
  const today = useToday(buildISO);
  const [s, set] = useUrlState({ mode: "one", date: "", due: "", breed: "avg", len: "", dairy: "0", bin: "", bout: "", herd: "Bella, 2026-05-01\nDaisy, 2026-05-20\nRosie, 2026-06-08" });
  const b = BREEDS.find((x) => x[0] === s.breed) ?? BREEDS[0];
  const len = Number(s.len) >= 250 && Number(s.len) <= 320 ? Math.round(Number(s.len)) : b[2];
  const mode = (["one", "reverse", "season", "herd"].includes(s.mode) ? s.mode : "one") as "one" | "reverse" | "season" | "herd";
  const bred = mode === "reverse" ? (iso.test(s.due) ? addDays(parseISO(s.due), -len) : addDays(today, -len + 100)) : iso.test(s.date) ? parseISO(s.date) : today;
  const due = addDays(bred, len), early = addDays(due, -4), late = addDays(due, 4);
  const dayNow = diffDays(bred, today), left = diffDays(today, due);
  const tri = Math.round(len / 3);
  const steps: [Date, string][] = [
    [addDays(bred, 21), "Watch for a return to heat about 21 days after breeding (cycles run about 18–24 days); a cow that cycles again is open."],
    [addDays(bred, 35), "From about a month after breeding, your vet can confirm pregnancy by ultrasound, blood test or palpation."],
    [addDays(bred, tri), "End of the first trimester."],
    [addDays(bred, tri * 2), "Start of the last trimester: most of the calf's growth happens now, so review nutrition and body condition with your vet or nutritionist."],
    ...(s.dairy === "1" ? [[addDays(due, -60), "Dairy: a dry period of about 60 days before calving is common; plan dry-off with your vet."] as [Date, string]] : []),
    [addDays(due, -14), "Two weeks out: clean, dry calving area ready; watch for udder fill and relaxed ligaments."],
    [addDays(due, 82), "Rebreed by about here to keep a 365-day calving interval (365 − " + len + " days of gestation = " + (365 - len) + " days after calving)."],
  ];
  const herd = s.herd.split("\n").map((l) => l.split(/[,;\t]/).map((x) => x.trim())).filter((p) => p.length >= 2 && iso.test(p[1]))
    .map(([name, d]) => { const bd = parseISO(d), dd = addDays(bd, len); return { name: name || "Cow", bred: bd, due: dd, left: diffDays(today, dd) }; })
    .sort((a, c) => a.due.getTime() - c.due.getTime());
  const bin = iso.test(s.bin) ? parseISO(s.bin) : null, bout = iso.test(s.bout) ? parseISO(s.bout) : null;
  const seasonOk = bin && bout && diffDays(bin, bout) >= 0;
  const seasonDays = seasonOk ? diffDays(bin!, bout!) : 0;
  const cycles = seasonOk ? Math.floor(seasonDays / 21) : 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Cow gestation calculator">
          <Segmented label="Calculate" value={mode} onChange={(v) => set("mode", v)} options={[{ id: "one", label: "Calving date" }, { id: "reverse", label: "Breeding date" }, { id: "season", label: "Breeding season" }, { id: "herd", label: "Whole herd" }]} />
          <div>
            <label htmlFor="breed" className="label">Breed</label>
            <select id="breed" className="field" value={b[0]} onChange={(e) => set("breed", e.target.value)}>{BREEDS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
          </div>
          <Field id="len" label="Custom gestation length (optional)" suffix="days" value={s.len} onChange={(v) => set("len", v)} min={0} hint="Use your herd's own average or the sire's EPD guidance" />
          {mode === "one" && <div><label htmlFor="date" className="label">Breeding (AI or bull exposure) date</label><input id="date" type="date" className="field" value={toISO(bred)} onChange={(e) => set("date", e.target.value)} /></div>}
          {mode === "reverse" && <div><label htmlFor="due" className="label">Target calving date</label><input id="due" type="date" className="field" value={toISO(due)} onChange={(e) => set("due", e.target.value)} /></div>}
          {mode === "season" && <div className="grid grid-cols-2 gap-3">
            <div><label htmlFor="bin" className="label">Bull in (or first AI)</label><input id="bin" type="date" className="field" value={s.bin} onChange={(e) => set("bin", e.target.value)} /></div>
            <div><label htmlFor="bout" className="label">Bull out (last breeding)</label><input id="bout" type="date" className="field" value={s.bout} onChange={(e) => set("bout", e.target.value)} /></div>
          </div>}
          {mode === "herd" && <div>
            <label htmlFor="herd" className="label">Cows and breeding dates (one per line: name, YYYY-MM-DD)</label>
            <textarea id="herd" rows={6} className="field font-mono" value={s.herd} onChange={(e) => set("herd", e.target.value)} spellCheck={false} />
          </div>}
          {(mode === "one" || mode === "reverse") && <Segmented label="Herd type" value={s.dairy === "1" ? "1" : "0"} onChange={(v) => set("dairy", v)} options={[{ id: "0", label: "Beef" }, { id: "1", label: "Dairy (show dry-off)" }]} />}
        </form>
        {mode === "herd" ? (
          <ResultCard label="Next cow due" error={herd.length ? null : "Add at least one line like: Bella, 2026-05-01"} value={herd.length ? <span data-testid="next">{herd.find((h) => h.left >= 0)?.name ?? herd[herd.length - 1].name}</span> : "–"}>
            {herd.length > 0 && <>
              <table className="mt-4 w-full text-sm" data-testid="herdtable">
                <thead><tr className="text-left subtle"><th className="py-1">Cow</th><th>Bred</th><th>Due</th><th>Days left</th></tr></thead>
                <tbody>{herd.map((h) => <tr key={h.name + h.due.getTime()} className="border-t border-[var(--border)]"><td className="py-1">{h.name}</td><td>{fmtShort(h.bred)}</td><td className="font-semibold">{fmtShort(h.due)}</td><td>{h.left >= 0 ? h.left : "due"}</td></tr>)}</tbody>
              </table>
              <button type="button" className="btn-ghost mt-4 text-sm" onClick={() => downloadCsv("calving-dates.csv", ["Cow", "Bred", "Due", "Window start", "Window end"], herd.map((h) => [h.name, toISO(h.bred), toISO(h.due), toISO(addDays(h.due, -4)), toISO(addDays(h.due, 4))]))}>Download CSV</button>
            </>}
          </ResultCard>
        ) : mode === "season" ? (
          <ResultCard label="Calving season" error={seasonOk ? null : "Enter bull-in and bull-out dates (bull out on or after bull in)."} value={seasonOk ? <span data-testid="season">{fmtShort(addDays(bin!, len))} – {fmtShort(addDays(bout!, len))}</span> : "–"}>
            {seasonOk && <>
              <p className="mt-1 text-sm muted">A {seasonDays}-day breeding season gives a {seasonDays}-day calving season, {len} days later.</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <Stat k="First calves" v={fmtShort(addDays(bin!, len))} />
                <Stat k="Last calves" v={fmtShort(addDays(bout!, len))} />
                <Stat k="Heat cycles covered" v={`${cycles} full 21-day cycle${cycles === 1 ? "" : "s"}`} />
                <Stat k="Pregnancy check from" v={fmtShort(addDays(bout!, 35))} />
              </dl>
              <table className="mt-4 w-full text-sm" data-testid="periods">
                <thead><tr className="text-left subtle"><th className="py-1">21-day period</th><th>Bred</th><th>Calves due</th></tr></thead>
                <tbody>{Array.from({ length: Math.max(1, Math.ceil((seasonDays + 1) / 21)) }, (_, i) => <tr key={i} className="border-t border-[var(--border)]"><td className="py-1">{i + 1}</td><td>{fmtShort(addDays(bin!, i * 21))}</td><td>{fmtShort(addDays(bin!, i * 21 + len))} – {fmtShort(addDays(bin!, Math.min(seasonDays, i * 21 + 20) + len))}</td></tr>)}</tbody>
              </table>
            </>}
          </ResultCard>
        ) : (
          <ResultCard label={mode === "reverse" ? "Breed on" : "Expected calving date"} value={<span data-testid="due">{fmtLong(mode === "reverse" ? bred : due)}</span>}>
            <p className="mt-1 text-sm muted">{mode === "reverse" ? `${len} days before ${fmtShort(due)}` : `${len} days after ${fmtShort(bred)} · most likely between ${fmtShort(early)} and ${fmtShort(late)}`}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Stat k="Day of pregnancy today" v={dayNow >= 0 && dayNow <= len + 14 ? `Day ${dayNow} of ${len}` : dayNow < 0 ? "Not bred yet" : "Past due"} />
              <Stat k="Days until calving" v={left >= 0 ? `${left} days` : "Date passed"} />
              <Stat k="Progress" v={`${Math.max(0, Math.min(100, Math.round((dayNow / len) * 100)))}%`} />
              <Stat k="Months pregnant" v={dayNow >= 0 ? `${Math.floor(dayNow / 30.44)} months ${Math.round(dayNow % 30.44)} days` : "–"} />
            </dl>
            <ol className="mt-4 space-y-2 text-sm" data-testid="timeline">{steps.map(([d, t]) => <li key={t}><strong>{fmtShort(d)}</strong> · {t}</li>)}</ol>
            <p className="mt-3 text-xs subtle">Cows can calve a week or more either side of the average; bull calves are often carried a day or two longer than heifer calves. Call your vet if labor stalls.</p>
          </ResultCard>
        )}
      </div>
      <div>
        <h2 className="text-base font-semibold">Gestation length by breed</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-[var(--border)]">
          <table className="w-full text-sm" data-testid="breeds">
            <thead className="bg-[var(--surface-2)]"><tr className="text-left"><th className="px-3 py-1.5">Breed</th><th className="px-3">Days</th><th className="px-3">Due if bred {fmtShort(bred)}</th></tr></thead>
            <tbody>{BREEDS.map(([id, label, d]) => <tr key={id} className={`border-t border-[var(--border)] ${id === b[0] ? "font-semibold" : ""}`}><td className="px-3 py-1">{label.replace(/ \(.*\)/, "")}</td><td className="px-3">{d}</td><td className="px-3">{fmtShort(addDays(bred, d))}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
