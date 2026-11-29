/**
 * Field capacity of farm and mowing equipment. Pure functions.
 * acres/hour = speed (mph) × width (ft) × field efficiency ÷ 8.25   (43,560 ft² per acre ÷ 5,280 ft per mile)
 * hectares/hour = speed (km/h) × width (m) × field efficiency ÷ 10
 */
export const acresPerHour = (mph: number, widthFt: number, eff: number) => (mph * widthFt * eff) / 8.25;
export const hectaresPerHour = (kmh: number, widthM: number, eff: number) => (kmh * widthM * eff) / 10;
export const HA_PER_ACRE = 0.40468564224;
/** Speed needed (mph) to cover `acresHr` with a width and efficiency. */
export const speedFor = (acresHr: number, widthFt: number, eff: number) => (acresHr * 8.25) / (widthFt * eff);

/** ASABE D497 examples (reproduced in Penn State, Virginia Tech and LibreTexts course material): field efficiency range and
 *  typical value, typical speed in mph where the source gives one. */
export const D497 = [
  { op: "Moldboard plow", lo: 70, hi: 90, typ: 85, mph: 4.5 },
  { op: "Field cultivator", lo: 70, hi: 90, typ: 85, mph: 7.0 },
  { op: "Corn picker sheller", lo: 60, hi: 75, typ: 65, mph: 2.5 },
  { op: "Small square baler", lo: 60, hi: 85, typ: 75, mph: null },
  { op: "Large square baler", lo: 70, hi: 90, typ: 80, mph: null },
  { op: "Large round baler", lo: 55, hi: 75, typ: 65, mph: 5.0 },
] as const;
