/**
 * Cardiac output (education). CO (L/min) = HR (beats/min) × SV (mL) ÷ 1000; SV = EDV − ESV; EF = SV ÷ EDV.
 * Fick: CO = VO₂ (mL/min) ÷ [(CaO₂ − CvO₂) (mL/dL) × 10]; O₂ content = k × Hb × SO₂ + 0.003 × PO₂ (k = 1.34, Hüfner).
 * CI = CO ÷ BSA. BSA: Mosteller √(cm × kg ÷ 3600); Du Bois 0.007184 × cm^0.725 × kg^0.425.
 * Resting reference ranges (StatPearls): CO 4–8 L/min, CI 2.5–4.0 L/min/m².
 */
export const co = (hr: number, sv: number) => (hr * sv) / 1000;
export const o2Content = (hb: number, satPct: number, po2: number, k = 1.34) => k * hb * (satPct / 100) + 0.003 * po2;
export const fick = (vo2: number, ca: number, cv: number) => vo2 / ((ca - cv) * 10);
export const bsaMosteller = (cm: number, kg: number) => Math.sqrt((cm * kg) / 3600);
export const bsaDuBois = (cm: number, kg: number) => 0.007184 * Math.pow(cm, 0.725) * Math.pow(kg, 0.425);
export type Flag = "low" | "normal" | "high";
export const flag = (x: number, lo: number, hi: number): Flag => (x < lo ? "low" : x > hi ? "high" : "normal");
export const RANGES = { co: [4, 8], ci: [2.5, 4], hr: [60, 100], sv: [60, 100], ef: [55, 70], svi: [33, 47] } as const;
