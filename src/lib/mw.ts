/** Megawatt conversions and power/energy relations. Pure functions. Factors: W per unit. */
export const POWER_UNITS = {
  W: { label: "watts (W)", w: 1 },
  kW: { label: "kilowatts (kW)", w: 1e3 },
  MW: { label: "megawatts (MW)", w: 1e6 },
  GW: { label: "gigawatts (GW)", w: 1e9 },
  TW: { label: "terawatts (TW)", w: 1e12 },
  hp: { label: "horsepower (hp, mechanical/imperial)", w: 745.69987158227022 },
  ps: { label: "metric horsepower (PS, CV)", w: 735.49875 },
  ehp: { label: "electrical horsepower", w: 746 },
  ftlbs: { label: "foot-pounds per second (ft·lbf/s)", w: 1.3558179483314004 },
  btuh: { label: "BTU per hour (BTU/h)", w: 0.29307107017 },
  mbtuh: { label: "million BTU per hour (MMBtu/h)", w: 293071.07017 },
  ton: { label: "tons of refrigeration", w: 3516.8528421 },
} as const;
export type PowerUnit = keyof typeof POWER_UNITS;
export const convertPower = (v: number, from: PowerUnit, to: PowerUnit) => (v * POWER_UNITS[from].w) / POWER_UNITS[to].w;

/** Real power in MW from voltage (kV), current (A) and power factor. Three-phase uses line-to-line voltage: P = √3·V·I·pf. */
export const mwFromVI = (kv: number, amps: number, pf: number, threePhase: boolean) => ((threePhase ? Math.sqrt(3) : 1) * kv * 1e3 * amps * pf) / 1e6;
export const ampsFromMw = (mw: number, kv: number, pf: number, threePhase: boolean) => (mw * 1e6) / ((threePhase ? Math.sqrt(3) : 1) * kv * 1e3 * pf);
export const mvaFromMw = (mw: number, pf: number) => mw / pf;

export const HOURS_PER_YEAR = 8760;
/** EIA: average annual electricity sold to a U.S. residential customer, 10,791 kWh in 2022. */
export const EIA_HOME_KWH_2022 = 10791;
/** Energy from a plant of `mw` running at capacity factor `cf` (0–1) for `hours`. */
export function energy(mw: number, hours: number, cf = 1) {
  const mwh = mw * hours * cf;
  return { mwh, kwh: mwh * 1000, gwh: mwh / 1000 };
}
/** Average homes whose yearly use a plant's annual output matches. */
export const homesPowered = (mw: number, cf: number, kwhPerHome = EIA_HOME_KWH_2022) => (mw * HOURS_PER_YEAR * cf * 1000) / kwhPerHome;
