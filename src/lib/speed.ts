/** Speed, distance and time. Pure functions; SI internally (metres, seconds). */
export const DIST = { km: { label: "kilometers", m: 1000 }, mi: { label: "miles", m: 1609.344 }, m: { label: "meters", m: 1 }, ft: { label: "feet", m: 0.3048 }, nmi: { label: "nautical miles", m: 1852 } } as const;
export const SPEED = { kmh: { label: "km/h", ms: 1000 / 3600 }, mph: { label: "mph", ms: 1609.344 / 3600 }, ms: { label: "m/s", ms: 1 }, kn: { label: "knots", ms: 1852 / 3600 }, fts: { label: "ft/s", ms: 0.3048 } } as const;
export type DistUnit = keyof typeof DIST;
export type SpeedUnit = keyof typeof SPEED;
/** "1:30:00", "45:00", "90" (minutes) or "1.5h" → seconds. */
export function parseTime(s: string): number {
  const t = s.trim().toLowerCase();
  if (!t) return NaN;
  const h = t.match(/^(\d+(?:\.\d+)?)\s*h$/); if (h) return Number(h[1]) * 3600;
  const parts = t.split(":");
  if (parts.length > 3 || parts.some((p) => !/^\d+(\.\d+)?$/.test(p))) return NaN;
  const n = parts.map(Number);
  if (n.length === 1) return n[0] * 60; // plain number = minutes
  if (n.length === 2) return n[0] * 60 + n[1]; // mm:ss
  return n[0] * 3600 + n[1] * 60 + n[2];
}
export function fmtTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "–";
  const s = Math.round(sec), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${m}:${String(r).padStart(2, "0")}`;
}
/** Average speed over legs = total distance ÷ total time (not the mean of the leg speeds). */
export const averageSpeed = (legs: { m: number; s: number }[]) => { const d = legs.reduce((a, l) => a + l.m, 0), t = legs.reduce((a, l) => a + l.s, 0); return { m: d, s: t, ms: t > 0 ? d / t : NaN }; };
