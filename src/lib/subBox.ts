/**
 * Subwoofer enclosure math. Pure functions; SI internally (m, m³, Hz) with helpers for in / ft³ / L.
 * Port tuning (Helmholtz): Fb = c/(2π) · √(A / (Vb · Leff)), Leff = L + k·D (k = 0.732 one flanged end, 0.85 both flanged).
 * Sealed (Thiele/Small): Vb = Vas / ((Qtc/Qts)² − 1), Fc = Fs·Qtc/Qts.
 * Vented (Keele curve fits): Vb = 15·Vas·Qts^2.87, Fb = 0.42·Fs·Qts^-0.9, F3 = 0.26·Fs·Qts^-1.4.
 */
export const C = 343; // speed of sound, m/s (≈20 °C)
export const M_PER_IN = 0.0254, L_PER_FT3 = 28.316846592, IN3_PER_FT3 = 1728;

export type Dims = { w: number; h: number; d: number; t: number }; // outside dimensions + wall thickness (same unit)
export function internal({ w, h, d, t }: Dims) { return { w: w - 2 * t, h: h - 2 * t, d: d - 2 * t }; }
export const grossVolume = (x: Dims) => { const i = internal(x); return i.w > 0 && i.h > 0 && i.d > 0 ? i.w * i.h * i.d : 0; };
/** Wedge box (one sloped face): inside volume = inner width × inner height × average of the inner top and bottom depths. */
export function wedgeVolume(w: number, h: number, dTop: number, dBot: number, t: number) {
  const iw = w - 2 * t, ih = h - 2 * t, a = dTop - 2 * t, b = dBot - 2 * t;
  return iw > 0 && ih > 0 && a > 0 && b > 0 ? iw * ih * (a + b) / 2 : 0;
}
/** Qtc of a sealed box of volume vb (same unit as Vas). */
export const qtcFor = (vas: number, qts: number, vb: number) => qts * Math.sqrt(vas / vb + 1);
/** Commonly cited port air-speed ceiling before audible chuffing (m/s). */
export const PORT_SPEED_LIMIT = 17;

/** Cut list for a butt-jointed box: front/back full size, top/bottom fit between them, sides fit inside all four. */
export function cutList({ w, h, d, t }: Dims) {
  return [
    { part: "Front & back (baffle)", qty: 2, a: w, b: h },
    { part: "Top & bottom", qty: 2, a: w, b: d - 2 * t },
    { part: "Sides", qty: 2, a: h - 2 * t, b: d - 2 * t },
  ];
}

export type Port = { kind: "round"; dia: number; n: number } | { kind: "slot"; w: number; h: number; n: number }; // metres
export const portArea = (p: Port) => (p.kind === "round" ? Math.PI * (p.dia / 2) ** 2 : p.w * p.h) * p.n;
/** Diameter of one port opening (round) or the equivalent-area diameter of one slot, for the end correction. */
export const portDia = (p: Port) => (p.kind === "round" ? p.dia : Math.sqrt((4 * p.w * p.h) / Math.PI));

/** Physical port length (m) for tuning fb (Hz) in net volume vb (m³). */
export function portLength(p: Port, vb: number, fb: number, k = 0.732) {
  const A = portArea(p);
  const leff = (C * C * A) / (4 * Math.PI * Math.PI * fb * fb * vb);
  return leff - k * portDia(p); // parallel ports act as one port of the total area; end correction uses one opening's diameter
}
/** Tuning (Hz) from a given physical port length. */
export const tuning = (p: Port, vb: number, len: number, k = 0.732) => (C / (2 * Math.PI)) * Math.sqrt(portArea(p) / (vb * (len + k * portDia(p))));

/**
 * Port length with the port's own volume taken out of the box: iterate net = gross − other − portVol(len).
 * Returns null if the port can't fit (length ≤ 0 or more volume than the box).
 */
export function solvePort(p: Port, grossM3: number, otherM3: number, fb: number, k = 0.732) {
  let net = grossM3 - otherM3, len = 0;
  for (let i = 0; i < 50; i++) {
    len = portLength(p, net, fb, k);
    const next = grossM3 - otherM3 - portArea(p) * Math.max(0, len);
    if (Math.abs(next - net) < 1e-12) break;
    net = next;
    if (net <= 0) return null;
  }
  return len > 0 && net > 0 ? { len, net, portVol: portArea(p) * len } : null;
}

/** Peak port air speed (m/s) from cone area Sd (m²) and one-way excursion Xmax (m) at tuning. */
export const portVelocity = (sd: number, xmax: number, fb: number, areaM2: number) => (2 * Math.PI * fb * sd * xmax) / areaM2;

export function sealedAlign(vasL: number, qts: number, fs: number, qtc: number) {
  const r = qtc / qts;
  if (r <= 1) return null;
  const vb = vasL / (r * r - 1), fc = fs * r;
  const a = 1 / (qtc * qtc) - 2;
  const f3 = fc * Math.sqrt((a + Math.sqrt(a * a + 4)) / 2);
  return { vb, fc, f3 };
}
export function ventedAlign(vasL: number, qts: number, fs: number) {
  return { vb: 15 * vasL * qts ** 2.87, fb: 0.42 * fs * qts ** -0.9, f3: 0.26 * fs * qts ** -1.4 };
}
